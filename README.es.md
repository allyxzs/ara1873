# ARA 1873 · Desert Road Planner

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1873 Desert Road Planner demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1873 logo" width="96" align="left">

**Agua, autonomía y contactos programados — cruce el espejismo con márgenes.**

Prepare un viaje por el desierto según agua llevada, autonomía de combustible, longitud de ruta, calor y contactos programados; compare travesías ficticias y calcule margen de combustible y agua por 100 km. Todo funciona en su máquina: sin cuenta, sin telemetría, sin red externa, cero dependencias (solo biblioteca estándar).

<br clear="left">

![La página panel oscura premium.](assets/print.png)

## Qué hace

- Puntuación 0-100 con nivel (excelente / bueno / atención / arriesgado), puntos por componente, recomendaciones para componentes débiles y dos cifras clave derivadas.
- Página trilingüe — interfaz completa en inglés (predeterminado), portugués y español, selector EN/PT/ES visible, preferencia guardada en `localStorage`, diseño móvil seguro en los tres.
- UI: desert highway mirage (accent `#fbbf24`), dark glass dashboard, big numbers, pills — its own layout, no shared skeleton.

- **Agua llevada** (`waterLiters`, L, 0-60, 30 pts) — Lleve al menos 12 L de agua por vehículo.
- **Autonomía de combustible** (`fuelRangeKm`, km, 0-1500, 25 pts) — Salga con tanque lleno; autonomía sobre 600 km.
- **Longitud de la ruta** (`routeKm`, km, 10-2000, 15 pts) — Divida travesías sobre 800 km.
- **Calor esperado** (`tempC`, °C, 0-60, 20 pts) — Evite conducir con calor de 48 °C.
- **Contactos programados** (`checkIns`, calls, 0-12, 10 pts) — Programe 4 contactos con alguien en casa.

![Puntuaciones de la demo, generadas por el propio agente (comando `grafico`, determinista byte a byte).](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1873 demo
ARA 1873 Desert Road Planner — demo (fictional data, 2026-12-18)
Items: 6 · Average: 70.14/100 · Best: Oasis Link (93.75) · Worst: Mirage Highway (27.53)
Bands: excellent 2 · good 2 · watch 1 · risky 1
  Dune Sea Crossing — 85.75 excellent
  Salt Flat Run — 81.22 good
  Red Canyon Road — 55.83 watch
  Mirage Highway — 27.53 risky
  Oasis Link — 93.75 excellent
  Stone Desert Track — 76.75 good
Recommendations for worst: waterLiters, fuelRangeKm, routeKm, tempC, checkIns
```

Analice sus propios valores desde un archivo JSON (vea `exemplo/entrada.json`):

```console
./bin/ara1873 prepare exemplo/entrada.json
```

## Cómo ejecutar

```console
./bin/ara1873 serve
```

Luego abra http://127.0.0.1:18730 — TypeScript, standard library only, zero dependencies.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1873","porta":18730}`
- `GET /api/demo` → fictional demo items, scores and summary (deterministic, offline).
- `POST /api/prepare` → JSON with the fields above; returns score, band, components, recommendations and derived numbers. Invalid values return `400` with an error code.

## Pruebas

```console
make check
```

## Privacidad

Todo funciona en su máquina: sin cuenta, sin telemetría, sin red externa, cero dependencias (solo biblioteca estándar). The server binds only to `127.0.0.1:18730`.

## Límites honestos

El calor del desierto puede matar rápido — siga la guía oficial de parques y carreteras, avise a alguien de su ruta y trate cada margen aquí como mínimo, nunca garantía.

## Licencia

MIT — vea [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
