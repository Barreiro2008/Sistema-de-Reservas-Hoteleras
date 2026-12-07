package com.hotel.reservas.controller;

import com.hotel.reservas.dto.Dto.*;
import com.hotel.reservas.service.HotelService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@Tag(name = "Hoteles", description = "Catálogo público y CRUD administrativo de hoteles")
public class HotelController {

    private final HotelService hotelService;

    public HotelController(HotelService hotelService) {
        this.hotelService = hotelService;
    }

    @GetMapping("/api/v1/hoteles")
    @Operation(summary = "Listar hoteles activos con filtro opcional por ciudad")
    public ResponseEntity<Page<HotelResponse>> listPublic(
            @RequestParam(required = false) String ciudad,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(hotelService.listPublic(ciudad, PageRequest.of(page, size)));
    }

    @GetMapping("/api/v1/hoteles/{id}")
    @Operation(summary = "Consultar detalle de un hotel")
    public ResponseEntity<HotelResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(hotelService.getById(id));
    }

    @GetMapping("/api/v1/admin/hoteles")
    @Operation(summary = "Listar todos los hoteles (Admin)")
    public ResponseEntity<Page<HotelResponse>> listAdmin(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(hotelService.listAllAdmin(PageRequest.of(page, size)));
    }

    @PostMapping("/api/v1/admin/hoteles")
    @Operation(summary = "Registrar nuevo hotel (Admin)")
    public ResponseEntity<HotelResponse> create(@Valid @RequestBody HotelRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hotelService.create(request));
    }

    @PutMapping("/api/v1/admin/hoteles/{id}")
    @Operation(summary = "Editar hotel existente (Admin)")
    public ResponseEntity<HotelResponse> update(@PathVariable Long id, @Valid @RequestBody HotelRequest request) {
        return ResponseEntity.ok(hotelService.update(id, request));
    }

    @PatchMapping("/api/v1/admin/hoteles/{id}/estado")
    @Operation(summary = "Activar o desactivar hotel (Admin)")
    public ResponseEntity<HotelResponse> toggleEstado(@PathVariable Long id, @RequestParam boolean activo) {
        return ResponseEntity.ok(hotelService.toggleEstado(id, activo));
    }
}
