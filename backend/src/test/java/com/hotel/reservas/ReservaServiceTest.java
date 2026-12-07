package com.hotel.reservas;

import com.hotel.reservas.dto.Dto.*;
import com.hotel.reservas.entity.*;
import com.hotel.reservas.exception.BusinessConflictException;
import com.hotel.reservas.repository.*;
import com.hotel.reservas.service.ReservaService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ReservaServiceTest {

    @Autowired private ReservaService reservaService;
    @Autowired private HotelRepository hotelRepo;
    @Autowired private TipoHabitacionRepository tipoRepo;
    @Autowired private HabitacionRepository habitacionRepo;
    @Autowired private ReservaRepository reservaRepo;

    private Habitacion habitacion;

    @BeforeEach
    void setup() {
        reservaRepo.deleteAll();
        habitacionRepo.deleteAll();
        hotelRepo.deleteAll();

        Hotel h = new Hotel();
        h.setNombre("Hotel Prueba");
        h.setDescripcion("Desc");
        h.setDireccion("Calle 1");
        h.setCiudad("Neiva");
        h.setPais("Colombia");
        h.setTelefono("3000000000");
        h.setEmailContacto("test@hotel.demo");
        h.setActivo(true);
        h = hotelRepo.save(h);

        TipoHabitacion t = new TipoHabitacion();
        t.setNombre("Suite-" + System.nanoTime());
        t = tipoRepo.save(t);

        Habitacion hab = new Habitacion();
        hab.setHotel(h);
        hab.setTipoHabitacion(t);
        hab.setCodigo("101");
        hab.setCapacidadMaxima(2);
        hab.setNumeroCamas(1);
        hab.setPrecioPorNoche(new BigDecimal("200000.00"));
        hab.setEstado(EstadoHabitacion.DISPONIBLE);
        this.habitacion = habitacionRepo.save(hab);
    }

    @Test
    void crearReservaYPrevenirSolapamiento() {
        LocalDate entrada = LocalDate.now().plusDays(3);
        LocalDate salida = LocalDate.now().plusDays(6);

        ReservaResponse res = reservaService.create("cliente@estadia.demo",
                new ReservaRequest(habitacion.getId(), entrada, salida, 2, "Sin observaciones"));

        assertEquals(3, res.cantidadNoches());
        assertEquals(0, new BigDecimal("600000.00").compareTo(res.precioTotal()));
        assertEquals("PENDIENTE", res.estado());
        assertTrue(res.codigoReserva().startsWith("RES-"));

        assertThrows(BusinessConflictException.class, () ->
                reservaService.create("cliente@estadia.demo",
                        new ReservaRequest(habitacion.getId(), entrada.plusDays(1), salida.plusDays(1), 1, null)));
    }
}
