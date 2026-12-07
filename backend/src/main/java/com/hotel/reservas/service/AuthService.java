package com.hotel.reservas.service;

import com.hotel.reservas.dto.Dto.*;
import com.hotel.reservas.entity.Rol;
import com.hotel.reservas.entity.Usuario;
import com.hotel.reservas.exception.BusinessConflictException;
import com.hotel.reservas.repository.RolRepository;
import com.hotel.reservas.repository.UsuarioRepository;
import com.hotel.reservas.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepo;
    private final RolRepository rolRepo;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;
    private final AuthenticationManager authManager;

    public AuthService(UsuarioRepository usuarioRepo, RolRepository rolRepo, PasswordEncoder encoder,
                       JwtService jwtService, AuthenticationManager authManager) {
        this.usuarioRepo = usuarioRepo;
        this.rolRepo = rolRepo;
        this.encoder = encoder;
        this.jwtService = jwtService;
        this.authManager = authManager;
    }

    @Transactional
    public AuthResponse register(RegistroRequest req) {
        String email = req.email().trim().toLowerCase();
        if (usuarioRepo.existsByEmail(email)) {
            throw new BusinessConflictException("Este correo electrónico ya se encuentra registrado.");
        }
        if (usuarioRepo.existsByDocumentoIdentidad(req.documentoIdentidad().trim())) {
            throw new BusinessConflictException("El documento de identidad ya está registrado.");
        }
        Rol rolCliente = rolRepo.findByNombre("CLIENTE")
                .orElseThrow(() -> new IllegalStateException("Rol CLIENTE no inicializado."));

        Usuario u = new Usuario();
        u.setRol(rolCliente);
        u.setNombreCompleto(req.nombreCompleto().trim());
        u.setEmail(email);
        u.setTelefono(req.telefono().trim());
        u.setDocumentoIdentidad(req.documentoIdentidad().trim());
        u.setPasswordHash(encoder.encode(req.password()));
        u.setActivo(true);
        usuarioRepo.save(u);

        String token = jwtService.generateToken(u.getEmail(), rolCliente.getNombre());
        return new AuthResponse(token, u.getEmail(), u.getNombreCompleto(), rolCliente.getNombre());
    }

    public AuthResponse login(LoginRequest req) {
        String email = req.email().trim().toLowerCase();
        authManager.authenticate(new UsernamePasswordAuthenticationToken(email, req.password()));
        Usuario u = usuarioRepo.findByEmail(email).orElseThrow();
        String token = jwtService.generateToken(u.getEmail(), u.getRol().getNombre());
        return new AuthResponse(token, u.getEmail(), u.getNombreCompleto(), u.getRol().getNombre());
    }
}
