# Mapa base de España (12-12-2026)
- **`mapa-espana.svg`**: comunidades autónomas (`c-<código INE>`) y provincias (`p-<código INE>`, con `data-c` = su comunidad), Canarias en recuadro y los países vecinos en gris. Gibraltar no se incluye.
- **Datos de España:** Instituto Geográfico Nacional, Equipamiento Geográfico de Referencia Nacional, a través del paquete `es-atlas` 0.6.0 (MIT). Licencia de los datos del IGN: **CC BY 4.0**. Hay que citar «© Instituto Geográfico Nacional» donde se use el mapa.
- **Países vecinos:** Natural Earth 1:50m (dominio público), a través de `world-atlas` 2 (ISC).
- **Proyección:** `geoConicConformalSpain` de `d3-composite-projections` (BSD-3). Los vecinos usan la misma cónica conforme de la península, así que encajan al píxel.
- **Para regenerarlo:** `gen-mapa.mjs`, con `d3-geo`, `topojson-client`, `d3-path`, `d3-composite-projections` y `world-atlas` instalados en una carpeta de herramientas aparte:
  `node gen-mapa.mjs <es-atlas>/es/provinces.json mapa-espana.svg`

## Baleares y Pitiusas (12-12-2026)
- `mapa-baleares.js` (islas de Baleares y municipios de las Pitiusas): límites municipales de **OpenStreetMap** (© colaboradores de OpenStreetMap, licencia ODbL), descargados con Overpass el 12-12-2026 y simplificados con `gen-baleares.mjs`. En el mapa sale «Mapa: © OpenStreetMap».
- Se usan estos y no los de es-atlas porque los del IGN de es-atlas están demasiado simplificados para ampliar las islas.
