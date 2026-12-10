# Inventario gráfico Earth Quest 5.0

Drive maestro: https://drive.google.com/drive/folders/1cEsgIuCbcd82bUOSn7AJ57pYf05flckY

Referencias aprobadas: Genesis https://drive.google.com/file/d/1c6cVEtLvqKUJ-M-GwPx7O8nfbY84VC5j/view ; nave https://drive.google.com/file/d/1WRj5zRWnWrYB_2GYTbkD_qiHbX5EMFmd/view ; HUD https://drive.google.com/file/d/1PxWmgLc2-XTqQMYveHcDBijJjFbriRNv/view . Paquete optimizado https://drive.google.com/file/d/1Pq0j-bomwgYlbGKCDRggjji67lcnaWKh/view .

Estados: pendiente → original disponible → optimizado verificado → integrado → validado en juego. No confundir aprobación estética con implementación.

## GEN-FIX

- [ ] EQ-GEN-FIX-001 — Universo primitivo
- [ ] EQ-GEN-FIX-002 — Campo de estrellas y nebulosas
- [ ] EQ-GEN-FIX-003 — Galaxias y formación estelar
- [ ] EQ-GEN-FIX-004 — Sistema solar completo
- [ ] EQ-GEN-FIX-005 — Cinturón de asteroides y órbitas
## GEN-INT

- [ ] EQ-GEN-INT-001 — Nave protagonista (original disponible en Drive; integración HD pendiente)
- [ ] EQ-GEN-INT-002 — Registro universo primitivo
- [ ] EQ-GEN-INT-003 — Estación estrellas y galaxias
- [ ] EQ-GEN-INT-004 — Registro sistema solar
- [ ] EQ-GEN-INT-005 — Baliza de acoplamiento
- [ ] EQ-GEN-INT-006 — Cristal
## HUD

- [ ] EQ-HUD-001 — Marco identidad
- [ ] EQ-HUD-002 — Nombre mundo
- [ ] EQ-HUD-003 — Misión actual
- [ ] EQ-HUD-004 — Consola central
- [ ] EQ-HUD-005 — Progreso
- [ ] EQ-HUD-006 — Radar independiente
- [ ] EQ-HUD-007 — Instrumentos
- [ ] EQ-HUD-008 — Preguntas y evaluación
- [ ] EQ-HUD-009 — Iconos navegación
- [ ] EQ-HUD-010 — Iconos guía y configuración
- [ ] EQ-HUD-011 — Estados botones
## FX

- [ ] EQ-FX-001 — Estrellas titilantes
- [ ] EQ-FX-002 — Propulsores
- [ ] EQ-FX-003 — Inclinación y desplazamiento
- [ ] EQ-FX-004 — Halo interactivo
- [ ] EQ-FX-005 — Destino radar
- [ ] EQ-FX-006 — Pulso escaneo
- [ ] EQ-FX-007 — Recuperación cristal
- [ ] EQ-FX-008 — Transición
## SCI

- [ ] EQ-SCI-001 — Evolución universo
- [ ] EQ-SCI-002 — Formación estrellas y galaxias
- [ ] EQ-SCI-003 — Orden planetas
- [ ] EQ-SCI-004 — Formación sistema solar

## Inventario preliminar de mundos posteriores (no producir antes de Genesis Master)

| Mundo | Fondos fijos | Interactivos | Gráficos dinámicos |
|---|---|---|---|
| Terra Origins | Tierra seccionada, Hadean, Archean | cuatro estaciones, reloj, registros de eones | transición, selección de capas |
| Aquaria | laboratorio acuático | H, O, C, reactor | movimiento molecular, cambios de estado |
| Pangaea | Tierra y mapas paleogeográficos | mapa, fósiles, rocas, marcas glaciales | desplazamiento continental |
| Terra Rift | paisaje tectónico | controlador, relay | límites divergente, convergente, transformante |
| Seismic Zone | estación sísmica y sección terrestre | sensores, foco, epicentro, transmisor, relay | señal, P/S y medios |
| Crystal Vault | caverna mineral | muestras, banco Mohs, balanza, cilindro | mediciones, desplazamiento, densidad |
| Final Relay | estación orbital | siete sockets de cristal | restauración del archivo |

Formatos: fondos WebP opacos, objetos WebP/PNG alfa, HUD marcos separados de texto DOM; diagramas científicos pueden ser vectoriales cuando precisión lo requiere. Identificador, mundo, tipo, versión, estado, enlace Drive, ruta GitHub, dimensiones, bytes, hash, procedencia, evidencia. No publicar enlaces Drive como dependencia de runtime.
