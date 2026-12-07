package com.hotel.reservas.controller;

import com.hotel.reservas.dto.Dto.*;
import com.hotel.reservas.entity.EstadoHabitacion;
import com.hotel.reservas.service.HabitacionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Habitaciones", description = "Consulta pública y CRUD administrativo de habitaciones")
public class HabitacionController {

    private final HabitacionService habitacionService;

    public HabitacionController(HabitacionService habitacionService) {
        this.habitacionService = habitacionService;
    }

    @GetMapping("/api/v1/hoteles/{hotelId}/habitaciones")
    @Operation(summary = "Listar habitaciones disponibles de un hotel")
    public ResponseEntity<List<HabitacionResponse>> listPublic(@PathVariable Long hotelId) {
        return ResponseEntity.ok(habitacionService.listByHotelPublic(hotelId));
    }

    @GetMapping("/api/v1/admin/hoteles/{hotelId}/habitaciones")
    @Operation(summary = "Listar todas las habitaciones de un hotel (Admin)")
    public ResponseEntity<List<HabitacionResponse>> listAdmin(@PathVariable Long hotelId) {
        return ResponseEntity.ok(habitacionService.listByHotelAdmin(hotelId));
    }

    @PostMapping("/api/v1/admin/habitaciones")
    @Operation(summary = "Registrar habitación (Admin)")
    public ResponseEntity<HabitacionResponse> create(@Valid @RequestBody HabitacionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(habitacionService.create(request));
    }

    @PutMapping("/api/v1/admin/habitaciones/{id}")
    @Operation(summary = "Editar habitación (Admin)")
    public ResponseEntity<HabitacionResponse> update(@PathVariable Long id, @Valid @RequestBody HabitacionRequest request) {
        return ResponseEntity.ok(habitacionService.update(id, request));
    }

    @PatchMapping("/api/v1/admin/habitaciones/{id}/estado")
    @Operation(summary = "Cambiar estado operativo de habitación (Admin)")
    public ResponseEntity<HabitacionResponse> changeEstado(@PathVariable Long id, @RequestParam EstadoHabitacion estado) {
        return ResponseEntity.ok(habitacionService.changeEstado(id, estado));
    }
}
