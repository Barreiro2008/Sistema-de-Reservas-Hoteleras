package com.hotel.reservas;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hotel.reservas.entity.*;
import com.hotel.reservas.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class IntegrationFlowTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private HotelRepository hotelRepo;
    @Autowired private TipoHabitacionRepository tipoRepo;
    @Autowired private HabitacionRepository habitacionRepo;
    @Autowired private ReservaRepository reservaRepo;
    @Autowired private NotificacionRepository notificacionRepo;

    private Long hotelId;
    private Long habitacionId;

    @BeforeEach
    void setup() {
        notificacionRepo.deleteAll();
        reservaRepo.deleteAll();
        habitacionRepo.deleteAll();
        hotelRepo.deleteAll();

        Hotel h = new Hotel();
        h.setNombre("Hotel Integración");
        h.setDescripcion("Hotel para pruebas de integración");
        h.setDireccion("Cra 10 #20-30");
        h.setCiudad("Cartagena");
        h.setPais("Colombia");
        h.setTelefono("3001112233");
        h.setEmailContacto("integ@hotel.demo");
        h.setActivo(true);
        h = hotelRepo.save(h);
        hotelId = h.getId();

        TipoHabitacion tipo = tipoRepo.findAll().stream().findFirst().orElseGet(() -> {
            TipoHabitacion t = new TipoHabitacion();
            t.setNombre("Estándar");
            t.setDescripcion("Estándar");
            return tipoRepo.save(t);
        });

        Habitacion hab = new Habitacion();
        hab.setHotel(h);
        hab.setTipoHabitacion(tipo);
        hab.setCodigo("501");
        hab.setCapacidadMaxima(3);
        hab.setNumeroCamas(2);
        hab.setPrecioPorNoche(new BigDecimal("250000.00"));
        hab.setEstado(EstadoHabitacion.DISPONIBLE);
        hab = habitacionRepo.save(hab);
        habitacionId = hab.getId();
    }

    @Test
    void corsAndPublicEndpointsRespondCorrectly() throws Exception {
        mockMvc.perform(options("/api/v1/hoteles")
                        .header("Origin", "http://localhost:5500")
                        .header("Access-Control-Request-Method", "GET"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5500"));

        mockMvc.perform(get("/api/v1/hoteles"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].nombre").value("Hotel Integración"));

        mockMvc.perform(get("/api/v1/hoteles/{id}/habitaciones", hotelId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].codigo").value("501"));
    }

    @Test
    void fullClientAndAdminReservationIntegrationFlow() throws Exception {
        // 1. Registro de nuevo cliente
        String regJson = """
                {
                  "nombreCompleto": "Laura Gómez",
                  "email": "laura.integ@estadia.demo",
                  "telefono": "3005556677",
                  "documentoIdentidad": "1099887766",
                  "password": "Password123"
                }
                """;
        MvcResult regRes = mockMvc.perform(post("/api/v1/auth/registro")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(regJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.rol").value("CLIENTE"))
                .andReturn();

        String clientToken = objectMapper.readTree(regRes.getResponse().getContentAsString()).get("token").asText();

        // 2. Cliente no puede acceder a rutas de admin
        mockMvc.perform(get("/api/v1/admin/reservas")
                        .header("Authorization", "Bearer " + clientToken))
                .andExpect(status().isForbidden());

        // 3. Cliente crea reserva válida
        LocalDate entrada = LocalDate.now().plusDays(10);
        LocalDate salida = LocalDate.now().plusDays(13);
        String reservaJson = String.format("""
                {
                  "habitacionId": %d,
                  "fechaEntrada": "%s",
                  "fechaSalida": "%s",
                  "numeroHuespedes": 2,
                  "observaciones": "Check-in tarde"
                }
                """, habitacionId, entrada, salida);

        MvcResult createRes = mockMvc.perform(post("/api/v1/reservas")
                        .header("Authorization", "Bearer " + clientToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(reservaJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.estado").value("PENDIENTE"))
                .andExpect(jsonPath("$.cantidadNoches").value(3))
                .andReturn();

        Long reservaId = objectMapper.readTree(createRes.getResponse().getContentAsString()).get("id").asLong();

        // 4. Validación de solapamiento (409 Conflict)
        mockMvc.perform(post("/api/v1/reservas")
                        .header("Authorization", "Bearer " + clientToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(reservaJson))
                .andExpect(status().isConflict());

        // 5. Cliente consulta sus reservas
        mockMvc.perform(get("/api/v1/reservas/mias")
                        .header("Authorization", "Bearer " + clientToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].id").value(reservaId));

        // 6. Login de administrador y confirmación/cancelación de reserva
        String adminLogin = """
                {
                  "email": "admin@estadia.demo",
                  "password": "Admin123"
                }
                """;
        MvcResult adminRes = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(adminLogin))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.rol").value("ADMIN"))
                .andReturn();

        JsonNode adminJson = objectMapper.readTree(adminRes.getResponse().getContentAsString());
        String adminToken = adminJson.get("token").asText();

        mockMvc.perform(patch("/api/v1/admin/reservas/{id}/confirmar", reservaId)
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.estado").value("CONFIRMADA"));

        mockMvc.perform(patch("/api/v1/admin/reservas/{id}/cancelar", reservaId)
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"motivo\":\"Prueba de integración completada\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.estado").value("CANCELADA"));
    }
}
