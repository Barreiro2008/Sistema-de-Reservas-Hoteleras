package com.hotel.reservas.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class Dto {
    public record RegistroRequest(
            @NotBlank @Size(min = 3) String nombreCompleto,
            @NotBlank @Email String email,
            @NotBlank @Size(min = 7) String telefono,
            @NotBlank String documentoIdentidad,
            @NotBlank @Size(min = 8) String password
    ) {}

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password
    ) {}

    public record AuthResponse(String token, String email, String nombre, String rol) {}

    public record HotelRequest(
            @NotBlank String nombre,
            @NotBlank String descripcion,
            @NotBlank String direccion,
            @NotBlank String ciudad,
            @NotBlank String pais,
            @NotBlank String telefono,
            @NotBlank @Email String emailContacto,
            String imagenUrl,
            String servicios
    ) {}

    public record HotelResponse(
            Long id, String nombre, String descripcion, String direccion,
            String ciudad, String pais, String telefono, String emailContacto,
            String imagenUrl, String servicios, Boolean activo
    ) {}

    public record HabitacionRequest(
            @NotNull Long hotelId,
            @NotNull Long tipoHabitacionId,
            @NotBlank String codigo,
            @NotNull @Min(1) Integer capacidadMaxima,
            @NotNull @Min(1) Integer numeroCamas,
            @NotNull @DecimalMin("0.01") BigDecimal precioPorNoche,
            String descripcion,
            String servicios
    ) {}

    public record HabitacionResponse(
            Long id, Long hotelId, String hotelNombre, String tipoNombre,
            String codigo, Integer capacidadMaxima, Integer numeroCamas,
            BigDecimal precioPorNoche, String descripcion, String servicios, String estado
    ) {}

    public record ReservaRequest(
            @NotNull Long habitacionId,
            @NotNull LocalDate fechaEntrada,
            @NotNull LocalDate fechaSalida,
            @NotNull @Min(1) Integer numeroHuespedes,
            String observaciones
    ) {}

    public record CancelacionRequest(
            @NotBlank String motivo
    ) {}

    public record ReservaResponse(
            Long id, String codigoReserva, String clienteEmail, String clienteNombre,
            Long habitacionId, String habitacionCodigo, String hotelNombre,
            LocalDate fechaEntrada, LocalDate fechaSalida, Integer numeroHuespedes,
            Integer cantidadNoches, BigDecimal precioNocheAplicado, BigDecimal precioTotal,
            String estado, String observaciones, String motivoCancelacion
    ) {}
}
