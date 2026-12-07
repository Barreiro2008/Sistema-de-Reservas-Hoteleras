package com.hotel.reservas.repository;

import com.hotel.reservas.entity.EstadoReserva;
import com.hotel.reservas.entity.Reserva;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.Optional;

public interface ReservaRepository extends JpaRepository<Reserva, Long> {
    Optional<Reserva> findByCodigoReserva(String codigoReserva);
    Page<Reserva> findByUsuarioId(Long usuarioId, Pageable pageable);
    Page<Reserva> findByUsuarioIdAndEstado(Long usuarioId, EstadoReserva estado, Pageable pageable);
    Page<Reserva> findByEstado(EstadoReserva estado, Pageable pageable);

    @Query("SELECT COUNT(r) > 0 FROM Reserva r " +
           "WHERE r.habitacion.id = :habitacionId " +
           "AND r.estado IN ('PENDIENTE', 'CONFIRMADA') " +
           "AND (:excludeId IS NULL OR r.id <> :excludeId) " +
           "AND r.fechaEntrada < :salida AND r.fechaSalida > :entrada")
    boolean existsOverlapping(@Param("habitacionId") Long habitacionId,
                              @Param("entrada") LocalDate entrada,
                              @Param("salida") LocalDate salida,
                              @Param("excludeId") Long excludeId);
}
