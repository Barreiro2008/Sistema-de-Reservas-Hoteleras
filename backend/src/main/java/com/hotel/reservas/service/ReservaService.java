package com.hotel.reservas.service;

import com.hotel.reservas.dto.Dto.*;
import com.hotel.reservas.entity.*;
import com.hotel.reservas.exception.BusinessConflictException;
import com.hotel.reservas.exception.ResourceNotFoundException;
import com.hotel.reservas.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

@Service
public class ReservaService {

    private final ReservaRepository reservaRepo;
    private final HabitacionRepository habitacionRepo;
    private final UsuarioRepository usuarioRepo;
    private final NotificacionRepository notificacionRepo;

    public ReservaService(ReservaRepository reservaRepo, HabitacionRepository habitacionRepo,
                          UsuarioRepository usuarioRepo, NotificacionRepository notificacionRepo) {
        this.reservaRepo = reservaRepo;
        this.habitacionRepo = habitacionRepo;
        this.usuarioRepo = usuarioRepo;
        this.notificacionRepo = notificacionRepo;
    }

    @Transactional
    public ReservaResponse create(String userEmail, ReservaRequest req) {
        Usuario cliente = usuarioRepo.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado."));
        Habitacion hab = habitacionRepo.findByIdWithLock(req.habitacionId())
                .orElseThrow(() -> new ResourceNotFoundException("Habitación no encontrada."));

        validateReservationRules(hab, req.fechaEntrada(), req.fechaSalida(), req.numeroHuespedes(), null);

        int noches = (int) ChronoUnit.DAYS.between(req.fechaEntrada(), req.fechaSalida());
        BigDecimal total = hab.getPrecioPorNoche().multiply(BigDecimal.valueOf(noches));

        Reserva res = new Reserva();
        res.setCodigoReserva(generateCode(req.fechaEntrada()));
        res.setUsuario(cliente);
        res.setHabitacion(hab);
        res.setFechaEntrada(req.fechaEntrada());
        res.setFechaSalida(req.fechaSalida());
        res.setNumeroHuespedes(req.numeroHuespedes());
        res.setCantidadNoches(noches);
        res.setPrecioNocheAplicado(hab.getPrecioPorNoche());
        res.setPrecioTotal(total);
        res.setEstado(EstadoReserva.PENDIENTE);
        res.setObservaciones(req.observaciones());

        Reserva saved = reservaRepo.save(res);
        notifyUser(cliente, saved, TipoNotificacion.CREACION,
                "Reserva registrada", "Tu reserva " + saved.getCodigoReserva() + " fue creada en estado PENDIENTE.");
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public Page<ReservaResponse> listMine(String userEmail, EstadoReserva estado, Pageable pageable) {
        Usuario cliente = usuarioRepo.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado."));
        Page<Reserva> page = estado == null
                ? reservaRepo.findByUsuarioId(cliente.getId(), pageable)
                : reservaRepo.findByUsuarioIdAndEstado(cliente.getId(), estado, pageable);
        return page.map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<ReservaResponse> listAdmin(EstadoReserva estado, Pageable pageable) {
        Page<Reserva> page = estado == null
                ? reservaRepo.findAll(pageable)
                : reservaRepo.findByEstado(estado, pageable);
        return page.map(this::toResponse);
    }

    @Transactional
    public ReservaResponse cancelByClient(Long reservaId, String userEmail, String motivo) {
        Reserva res = reservaRepo.findById(reservaId)
                .orElseThrow(() -> new ResourceNotFoundException("Reserva no encontrada."));
        if (!res.getUsuario().getEmail().equalsIgnoreCase(userEmail)) {
            throw new AccessDeniedException("Solo puedes cancelar tus propias reservas.");
        }
        if (res.getEstado() != EstadoReserva.PENDIENTE && res.getEstado() != EstadoReserva.CONFIRMADA) {
            throw new BusinessConflictException("La reserva no puede cancelarse en estado " + res.getEstado());
        }
        if (!res.getFechaEntrada().isAfter(LocalDate.now())) {
            throw new BusinessConflictException("Las cancelaciones con menos de 24 horas requieren autorización administrativa.");
        }

        res.setEstado(EstadoReserva.CANCELADA);
        res.setMotivoCancelacion(motivo != null && !motivo.isBlank() ? motivo.trim() : "Cancelada por el cliente.");
        res.setCanceladaEn(OffsetDateTime.now());
        Reserva saved = reservaRepo.save(res);

        notifyUser(saved.getUsuario(), saved, TipoNotificacion.CANCELACION,
                "Reserva cancelada", "Tu reserva " + saved.getCodigoReserva() + " fue cancelada.");
        return toResponse(saved);
    }

    @Transactional
    public ReservaResponse confirmByAdmin(Long reservaId) {
        Reserva res = reservaRepo.findById(reservaId)
                .orElseThrow(() -> new ResourceNotFoundException("Reserva no encontrada."));
        if (res.getEstado() != EstadoReserva.PENDIENTE) {
            throw new BusinessConflictException("Solo se pueden confirmar reservas en estado PENDIENTE.");
        }
        res.setEstado(EstadoReserva.CONFIRMADA);
        Reserva saved = reservaRepo.save(res);

        notifyUser(saved.getUsuario(), saved, TipoNotificacion.CONFIRMACION,
                "Reserva confirmada", "Tu reserva " + saved.getCodigoReserva() + " ha sido confirmada.");
        return toResponse(saved);
    }

    @Transactional
    public ReservaResponse cancelByAdmin(Long reservaId, String motivo) {
        Reserva res = reservaRepo.findById(reservaId)
                .orElseThrow(() -> new ResourceNotFoundException("Reserva no encontrada."));
        if (res.getEstado() != EstadoReserva.PENDIENTE && res.getEstado() != EstadoReserva.CONFIRMADA) {
            throw new BusinessConflictException("La reserva ya se encuentra en estado terminal.");
        }
        res.setEstado(EstadoReserva.CANCELADA);
        res.setMotivoCancelacion(motivo.trim());
        res.setCanceladaEn(OffsetDateTime.now());
        Reserva saved = reservaRepo.save(res);

        notifyUser(saved.getUsuario(), saved, TipoNotificacion.CANCELACION,
                "Reserva cancelada por administración", "Tu reserva " + saved.getCodigoReserva() + " fue cancelada: " + motivo);
        return toResponse(saved);
    }

    private void validateReservationRules(Habitacion hab, LocalDate entrada, LocalDate salida,
                                          Integer huespedes, Long excludeId) {
        if (!Boolean.TRUE.equals(hab.getHotel().getActivo())) {
            throw new BusinessConflictException("El hotel seleccionado no se encuentra activo.");
        }
        if (hab.getEstado() != EstadoHabitacion.DISPONIBLE) {
            throw new BusinessConflictException("La habitación no está disponible para reservas.");
        }
        if (entrada.isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("La fecha de entrada no puede ser anterior a hoy.");
        }
        if (!salida.isAfter(entrada)) {
            throw new IllegalArgumentException("La fecha de salida debe ser posterior a la fecha de entrada.");
        }
        if (huespedes > hab.getCapacidadMaxima()) {
            throw new IllegalArgumentException("El número de huéspedes supera la capacidad máxima de la habitación.");
        }
        if (reservaRepo.existsOverlapping(hab.getId(), entrada, salida, excludeId)) {
            throw new BusinessConflictException("La habitación ya tiene una reserva activa en las fechas seleccionadas.");
        }
    }

    private String generateCode(LocalDate entrada) {
        String datePart = entrada.format(DateTimeFormatter.BASIC_ISO_DATE);
        String randPart = UUID.randomUUID().toString().substring(0, 4).toUpperCase();
        return "RES-" + datePart + "-" + randPart;
    }

    private void notifyUser(Usuario user, Reserva res, TipoNotificacion tipo, String titulo, String mensaje) {
        Notificacion n = new Notificacion();
        n.setUsuario(user);
        n.setReserva(res);
        n.setTipo(tipo);
        n.setTitulo(titulo);
        n.setMensaje(mensaje);
        notificacionRepo.save(n);
    }

    private ReservaResponse toResponse(Reserva r) {
        return new ReservaResponse(
                r.getId(), r.getCodigoReserva(), r.getUsuario().getEmail(), r.getUsuario().getNombreCompleto(),
                r.getHabitacion().getId(), r.getHabitacion().getCodigo(), r.getHabitacion().getHotel().getNombre(),
                r.getFechaEntrada(), r.getFechaSalida(), r.getNumeroHuespedes(), r.getCantidadNoches(),
                r.getPrecioNocheAplicado(), r.getPrecioTotal(), r.getEstado().name(),
                r.getObservaciones(), r.getMotivoCancelacion());
    }
}
