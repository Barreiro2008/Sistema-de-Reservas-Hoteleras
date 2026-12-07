package com.hotel.reservas.repository;

import com.hotel.reservas.entity.EstadoHabitacion;
import com.hotel.reservas.entity.Habitacion;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface HabitacionRepository extends JpaRepository<Habitacion, Long> {
    List<Habitacion> findByHotelId(Long hotelId);
    List<Habitacion> findByHotelIdAndEstado(Long hotelId, EstadoHabitacion estado);
    boolean existsByHotelIdAndCodigo(Long hotelId, String codigo);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT h FROM Habitacion h JOIN FETCH h.hotel WHERE h.id = :id")
    Optional<Habitacion> findByIdWithLock(@Param("id") Long id);
}
