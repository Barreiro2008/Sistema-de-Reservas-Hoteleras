package com.hotel.reservas.service;

import com.hotel.reservas.dto.Dto.*;
import com.hotel.reservas.entity.*;
import com.hotel.reservas.exception.BusinessConflictException;
import com.hotel.reservas.exception.ResourceNotFoundException;
import com.hotel.reservas.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class HabitacionService {

    private final HabitacionRepository habitacionRepo;
    private final HotelRepository hotelRepo;
    private final TipoHabitacionRepository tipoRepo;

    public HabitacionService(HabitacionRepository habitacionRepo, HotelRepository hotelRepo, TipoHabitacionRepository tipoRepo) {
        this.habitacionRepo = habitacionRepo;
        this.hotelRepo = hotelRepo;
        this.tipoRepo = tipoRepo;
    }

    @Transactional(readOnly = true)
    public List<HabitacionResponse> listByHotelPublic(Long hotelId) {
        return habitacionRepo.findByHotelIdAndEstado(hotelId, EstadoHabitacion.DISPONIBLE)
                .stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<HabitacionResponse> listByHotelAdmin(Long hotelId) {
        return habitacionRepo.findByHotelId(hotelId).stream().map(this::toResponse).toList();
    }

    @Transactional
    public HabitacionResponse create(HabitacionRequest req) {
        Hotel hotel = hotelRepo.findById(req.hotelId())
                .orElseThrow(() -> new ResourceNotFoundException("Hotel no encontrado."));
        TipoHabitacion tipo = tipoRepo.findById(req.tipoHabitacionId())
                .orElseThrow(() -> new ResourceNotFoundException("Tipo de habitación no encontrado."));
        String codigo = req.codigo().trim();
        if (habitacionRepo.existsByHotelIdAndCodigo(hotel.getId(), codigo)) {
            throw new BusinessConflictException("Ya existe una habitación con el código " + codigo + " en este hotel.");
        }

        Habitacion hab = new Habitacion();
        hab.setHotel(hotel);
        hab.setTipoHabitacion(tipo);
        hab.setCodigo(codigo);
        hab.setCapacidadMaxima(req.capacidadMaxima());
        hab.setNumeroCamas(req.numeroCamas());
        hab.setPrecioPorNoche(req.precioPorNoche());
        hab.setDescripcion(req.descripcion());
        hab.setServicios(req.servicios());
        hab.setEstado(EstadoHabitacion.DISPONIBLE);
        return toResponse(habitacionRepo.save(hab));
    }

    @Transactional
    public HabitacionResponse update(Long id, HabitacionRequest req) {
        Habitacion hab = habitacionRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Habitación no encontrada."));
        TipoHabitacion tipo = tipoRepo.findById(req.tipoHabitacionId())
                .orElseThrow(() -> new ResourceNotFoundException("Tipo de habitación no encontrado."));

        hab.setTipoHabitacion(tipo);
        hab.setCodigo(req.codigo().trim());
        hab.setCapacidadMaxima(req.capacidadMaxima());
        hab.setNumeroCamas(req.numeroCamas());
        hab.setPrecioPorNoche(req.precioPorNoche());
        hab.setDescripcion(req.descripcion());
        hab.setServicios(req.servicios());
        return toResponse(habitacionRepo.save(hab));
    }

    @Transactional
    public HabitacionResponse changeEstado(Long id, EstadoHabitacion estado) {
        Habitacion hab = habitacionRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Habitación no encontrada."));
        hab.setEstado(estado);
        return toResponse(habitacionRepo.save(hab));
    }

    private HabitacionResponse toResponse(Habitacion h) {
        return new HabitacionResponse(
                h.getId(), h.getHotel().getId(), h.getHotel().getNombre(),
                h.getTipoHabitacion().getNombre(), h.getCodigo(), h.getCapacidadMaxima(),
                h.getNumeroCamas(), h.getPrecioPorNoche(), h.getDescripcion(),
                h.getServicios(), h.getEstado().name());
    }
}
