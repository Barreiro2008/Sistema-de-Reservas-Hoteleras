# Guía Rápida de Sustentación SENA — Semana 1

Esta guía resume los puntos clave para explicar y sustentar con claridad el trabajo de la **Semana 1** (Análisis, Diseño y Prototipo).

## 1. ¿Qué problema resolvemos?
Los hoteles pequeños y medianos que gestionan reservas en hojas de cálculo o mensajería sufren **sobreventa (cruces de fechas)**, falta de visibilidad de disponibilidad en tiempo real, desorden en estados de reserva y ausencia de reportes de ocupación.

## 2. ¿Por qué esta arquitectura?
- **Monolito modular por capas en Spring Boot (`ADR-0001`):** Evita la complejidad innecesaria de microservicios para un equipo pequeño en 4 semanas, manteniendo separación clara entre `controller`, `dto`, `service`, `repository`, `entity`, `security` y `exception`.
- **PostgreSQL (`ADR-0002`):** Garantiza integridad referencial (`ON DELETE RESTRICT`), cálculos monetarios exactos (`numeric(12,2)`) y transacciones ACID.
- **JWT + BCrypt (`ADR-0003`):** Seguridad stateless separando claramente los permisos de `Visitante`, `CLIENTE` y `ADMIN`.

## 3. ¿Cómo evitamos que dos personas reserven la misma habitación? (Pregunta clave)
1. **Regla de negocio `RN-001`:** Dos reservas activas (`PENDIENTE` o `CONFIRMADA`) no pueden solaparse (`entradaA < salidaB` y `salidaA > entradaB`), permitiendo que una entre el mismo día en que otra sale (`check-out = check-in`).
2. **En Spring Boot:** Transacción `@Transactional` con bloqueo pesimista (`SELECT ... FOR UPDATE`) al verificar disponibilidad.
3. **En PostgreSQL:** Restricción de exclusión `EXCLUDE USING gist` con `daterange(fecha_entrada, fecha_salida, '[)')` como barrera final en base de datos.

## 4. Cifras del alcance y planificación (Scrum — MVP)
- **8 Épicas** (`EP-01` a `EP-08`)
- **30 Historias de Usuario MVP** (`HU-001` a `HU-030`, **81 Story Points** totales) + 6 historias de Versión Futura
- **40 Requisitos Funcionales MVP** (`RF-001` a `RF-040`) + 6 futuros (`RF-FUT-01` a `RF-FUT-06`)
- **18 Requisitos No Funcionales** (`RNF-001` a `RNF-018`)
- **18 Reglas de Negocio** (`RN-001` a `RN-018`)
- **33 Casos de Prueba trazados** (`CP-01` a `CP-33`)

## 5. Demostración en vivo recomendada
1. Mostrar el documento consolidado `docs/SRS_Sistema_de_Reservas_Hoteleras.pdf` con los diagramas UML y el modelo ER.
2. Abrir `prototipo/index.html` y demostrar:
   - Búsqueda por ciudad y fechas.
   - Creación de reserva con cálculo automático de noches, total y validación de solapamiento.
   - Inicio de sesión como `admin@estadia.demo` (`Admin123`) para confirmar o cancelar la reserva recién creada y ver actualizados los KPIs del dashboard.
3. Mostrar en GitHub la organización por Issues, ramas (`main`, `dev`, `QA`, `docs/*`, `feature/*`) y Pull Requests.
