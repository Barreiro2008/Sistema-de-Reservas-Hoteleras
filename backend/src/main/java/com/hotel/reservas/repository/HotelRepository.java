package com.hotel.reservas.repository;

import com.hotel.reservas.entity.Hotel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface HotelRepository extends JpaRepository<Hotel, Long> {
    Page<Hotel> findByActivoTrue(Pageable pageable);

    @Query("SELECT h FROM Hotel h WHERE h.activo = true " +
           "AND (:ciudad IS NULL OR LOWER(h.ciudad) LIKE LOWER(CONCAT('%', :ciudad, '%')))")
    Page<Hotel> searchActive(@Param("ciudad") String ciudad, Pageable pageable);
}
