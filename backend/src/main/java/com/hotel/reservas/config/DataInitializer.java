package com.hotel.reservas.config;

import com.hotel.reservas.entity.Rol;
import com.hotel.reservas.entity.Usuario;
import com.hotel.reservas.repository.RolRepository;
import com.hotel.reservas.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedUsers(RolRepository rolRepo, UsuarioRepository userRepo, PasswordEncoder encoder) {
        return args -> {
            Rol clienteRol = rolRepo.findByNombre("CLIENTE").orElseGet(() -> {
                Rol r = new Rol();
                r.setNombre("CLIENTE");
                r.setDescripcion("Usuario cliente");
                return rolRepo.save(r);
            });
            Rol adminRol = rolRepo.findByNombre("ADMIN").orElseGet(() -> {
                Rol r = new Rol();
                r.setNombre("ADMIN");
                r.setDescripcion("Administrador");
                return rolRepo.save(r);
            });

            if (!userRepo.existsByEmail("admin@estadia.demo")) {
                Usuario admin = new Usuario();
                admin.setRol(adminRol);
                admin.setNombreCompleto("Administrador General");
                admin.setEmail("admin@estadia.demo");
                admin.setTelefono("3009876543");
                admin.setDocumentoIdentidad("ADMIN-0001");
                admin.setPasswordHash(encoder.encode("Admin123"));
                userRepo.save(admin);
            }

            if (!userRepo.existsByEmail("cliente@estadia.demo")) {
                Usuario cliente = new Usuario();
                cliente.setRol(clienteRol);
                cliente.setNombreCompleto("Juan Manuel Barreiro");
                cliente.setEmail("cliente@estadia.demo");
                cliente.setTelefono("3001234567");
                cliente.setDocumentoIdentidad("1000000001");
                cliente.setPasswordHash(encoder.encode("Password123"));
                userRepo.save(cliente);
            }
        };
    }
}
