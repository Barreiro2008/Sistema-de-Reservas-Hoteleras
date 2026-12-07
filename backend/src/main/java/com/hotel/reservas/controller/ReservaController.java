package com.hotel.reservas.controller;

import com.hotel.reservas.dto.Dto.*;
import com.hotel.reservas.entity.EstadoReserva;
import com.hotel.reservas.service.ReservaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@Tag(name = "Reservas", description = "Gestión de reservas de clientes y operación administrativa")
public class ReservaController {

    private final ReservaService reservaService;

    public ReservaController(ReservaService reservaService) {
        this.reservaService = reservaService;
    }

    @PostMapping("/api/v1/reservas")
    @Operation(summary = "Crear una reserva validando disponibilidad y calculando total")
    public ResponseEntity<ReservaResponse> create(Authentication auth, @Valid @RequestBody ReservaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(reservaService.create(auth.getName(), request));
    }

    @GetMapping("/api/v1/reservas/mias")
    @Operation(summary = "Listar reservas del cliente autenticado")
    public ResponseEntity<Page<ReservaResponse>> listMine(
            Authentication auth,
            @RequestParam(required = false) EstadoReserva estado,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(reservaService.listMine(auth.getName(), estado, PageRequest.of(page, size)));
    }

    @PatchMapping("/api/v1/reservas/{id}/cancelar")
    @Operation(summary = "Cancelar reserva propia (requiere >= 24h)")
    public ResponseEntity<ReservaResponse> cancelMine(
            Authentication auth,
            @PathVariable Long id,
            @RequestParam(required = false) String motivo) {
        return ResponseEntity.ok(reservaService.cancelByClient(id, auth.getName(), motivo));
    }

    @GetMapping("/api/v1/admin/reservas")
    @Operation(summary = "Listar todas las reservas (Admin)")
    public ResponseEntity<Page<ReservaResponse>> listAdmin(
            @RequestParam(required = false) EstadoReserva estado,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(reservaService.listAdmin(estado, PageRequest.of(page, size)));
    }

    @PatchMapping("/api/v1/admin/reservas/{id}/confirmar")
    @Operation(summary = "Confirmar reserva pendiente (Admin)")
    public ResponseEntity<ReservaResponse> confirm(@PathVariable Long id) {
        return ResponseEntity.ok(reservaService.confirmByAdmin(id));
    }

    @PatchMapping("/api/v1/admin/reservas/{id}/cancelar")
    @Operation(summary = "Cancelar reserva con motivo obligatorio (Admin)")
    public ResponseEntity<ReservaResponse> cancelAdmin(
            @PathVariable Long id,
            @Valid @RequestBody CancelacionRequest request) {
        return ResponseEntity.ok(reservaService.cancelByAdmin(id, request.motivo()));
    }
}
