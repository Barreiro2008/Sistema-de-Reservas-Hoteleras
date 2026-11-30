# Planteamiento del Problema

## 1. Descripción de la situación actual

En numerosos establecimientos hoteleros pequeños y medianos, la gestión de habitaciones, disponibilidad y solicitudes de reserva continúa realizándose mediante hojas de cálculo, cuadernos de registro o canales de mensajería instantánea sin centralización. Esta operación fragmentada genera inconsistencias frecuentes entre la disponibilidad real y la información entregada al huésped.

Cuando un cliente solicita una habitación por teléfono o mensajería, el personal debe consultar manualmente qué habitaciones están libres en un rango de fechas, calcular de forma manual el total de noches y la tarifa aplicable, y anotar el compromiso sin validaciones automáticas. Ante cambios de fechas, cancelaciones o picos de demanda, se producen errores humanos que afectan directamente la experiencia del cliente y la rentabilidad del hotel.

## 2. Identificación del problema

La ausencia de una plataforma web centralizada con validación transaccional de disponibilidad provoca cuatro problemas críticos:

1. **Sobreventa (overbooking) y cruce de fechas:** Al no existir una verificación automática de solapamiento de fechas sobre cada habitación, dos clientes pueden recibir confirmación para la misma habitación en fechas traslapadas.
2. **Baja visibilidad de disponibilidad en tiempo real:** Los clientes no pueden consultar de forma autónoma qué hoteles y habitaciones cumplen con sus criterios (ubicación, fechas, capacidad y presupuesto).
3. **Desorden en el seguimiento de estados de reserva:** Sin un ciclo de vida controlado (`PENDIENTE`, `CONFIRMADA`, `CANCELADA`, `COMPLETADA`), resulta difícil distinguir reservas confirmadas de solicitudes pendientes o canceladas.
4. **Carencia de indicadores operativos:** Los administradores carecen de reportes consolidados de ocupación, reservas por periodo y disponibilidad por hotel para tomar decisiones oportunas.

## 3. Formulación del problema

¿Cómo diseñar y desarrollar una plataforma web de reservas hoteleras, segura y mantenible con Java, Spring Boot y PostgreSQL, que centralice la gestión de hoteles, habitaciones y reservas, garantice la integridad de la disponibilidad sin solapamiento de fechas y ofrezca control operativo para administradores y autoservicio para clientes?
