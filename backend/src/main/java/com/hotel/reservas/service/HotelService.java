package com.hotel.reservas.service;

import com.hotel.reservas.dto.Dto.*;
import com.hotel.reservas.entity.Hotel;
import com.hotel.reservas.exception.ResourceNotFoundException;
import com.hotel.reservas.repository.HotelRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class HotelService {

    private final HotelRepository hotelRepo;

    public HotelService(HotelRepository hotelRepo) {
        this.hotelRepo = hotelRepo;
    }

    public Page<HotelResponse> listPublic(String ciudad, Pageable pageable) {
        if (ciudad == null || ciudad.isBlank()) {
            return hotelRepo.findByActivoTrue(pageable).map(this::toResponse);
        }
        return hotelRepo.findByActivoTrueAndCiudadContainingIgnoreCase(ciudad.trim(), pageable)
                .map(this::toResponse);
    }

    public Page<HotelResponse> listAllAdmin(Pageable pageable) {
        return hotelRepo.findAll(pageable).map(this::toResponse);
    }

    public HotelResponse getById(Long id) {
        Hotel h = hotelRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel no encontrado."));
        return toResponse(h);
    }

    @Transactional
    public HotelResponse create(HotelRequest req) {
        Hotel h = new Hotel();
        apply(h, req);
        h.setActivo(true);
        return toResponse(hotelRepo.save(h));
    }

    @Transactional
    public HotelResponse update(Long id, HotelRequest req) {
        Hotel h = hotelRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel no encontrado."));
        apply(h, req);
        return toResponse(hotelRepo.save(h));
    }

    @Transactional
    public HotelResponse toggleEstado(Long id, boolean activo) {
        Hotel h = hotelRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel no encontrado."));
        h.setActivo(activo);
        return toResponse(hotelRepo.save(h));
    }

    private void apply(Hotel h, HotelRequest req) {
        h.setNombre(req.nombre().trim());
        h.setDescripcion(req.descripcion().trim());
        h.setDireccion(req.direccion().trim());
        h.setCiudad(req.ciudad().trim());
        h.setPais(req.pais().trim());
        h.setTelefono(req.telefono().trim());
        h.setEmailContacto(req.emailContacto().trim());
        h.setImagenUrl(req.imagenUrl());
        h.setServicios(req.servicios());
    }

    private HotelResponse toResponse(Hotel h) {
        return new HotelResponse(
                h.getId(), h.getNombre(), h.getDescripcion(), h.getDireccion(),
                h.getCiudad(), h.getPais(), h.getTelefono(), h.getEmailContacto(),
                h.getImagenUrl(), h.getServicios(), h.getActivo());
    }
}
