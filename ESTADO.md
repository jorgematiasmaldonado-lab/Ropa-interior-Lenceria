# ESTADO · Ropa Interior & Lencería

> Archivo que leen Jarvis y Claude Code para saber cómo va el proyecto.
> Lo actualiza Claude Code al final de cada sesión de trabajo (ver `CLAUDE.md`).
> Primera versión armada por Claude Code a partir del código y los commits. El porcentaje es una estimación: corregilo si no coincide.

**Autor:** Maldonado Jorge Matias
**Última actualización:** 13/12/2026

## Descripción
App de gestión para un comercio de ropa interior: catálogo, stock, clientes, compras y catálogo para compartir. Guarda los datos en el dispositivo.

## Avance
**70 %** · **Fase 1 — Versión 1 con stock y catálogo compartible.**

## Último trabajo hecho
- Se sumó el registro anónimo de uso para el Panel JMM: visitas, errores, dispositivo y horario.
- No guarda datos personales: solo un código al azar por dispositivo.
- Si no hay internet, la visita no se registra y la app funciona igual.
- La política de seguridad ahora permite la conexión a Firestore, solo para ese registro.
- Versión de la app subida para que los celulares tomen el cambio.

## Pendientes
- [ ] Agregar respaldo de datos.
- [ ] Probar con el cliente.

## Problemas conocidos
- Los datos quedan solo en el dispositivo.

## Próximos pasos
- Recibir la devolución del cliente.
