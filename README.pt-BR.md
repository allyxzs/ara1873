# ARA 1873 · Desert Road Planner

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1873 Desert Road Planner demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1873 logo" width="96" align="left">

**Água, autonomia e contatos programados — cruze a miragem com margens.**

Prepare uma viagem pelo deserto a partir de água levada, autonomia de combustível, comprimento da rota, calor e contatos programados; compare travessias fictícias e calcule margem de combustível e água por 100 km. Tudo roda na sua máquina: sem conta, sem telemetria, sem rede externa, zero dependências (só biblioteca padrão).

<br clear="left">

![A página dashboard escura premium.](assets/print.png)

## O que faz

- Pontuação 0-100 com faixa (excelente / bom / atenção / arriscado), pontos por componente, recomendações para componentes fracos e dois números-chave derivados.
- Página trilíngue — interface completa em inglês (padrão), português e espanhol, seletor EN/PT/ES visível, preferência salva em `localStorage`, layout mobile seguro nos três.
- UI: desert highway mirage (accent `#fbbf24`), dark glass dashboard, big numbers, pills — its own layout, no shared skeleton.

- **Água levada** (`waterLiters`, L, 0-60, 30 pts) — Leve pelo menos 12 L de água por veículo.
- **Autonomia de combustível** (`fuelRangeKm`, km, 0-1500, 25 pts) — Saia de tanque cheio; autonomia acima de 600 km.
- **Comprimento da rota** (`routeKm`, km, 10-2000, 15 pts) — Divida travessias acima de 800 km.
- **Calor esperado** (`tempC`, °C, 0-60, 20 pts) — Evite dirigir sob calor de 48 °C.
- **Contatos programados** (`checkIns`, calls, 0-12, 10 pts) — Programe 4 contatos com alguém em casa.

![Pontuações da demo, geradas pelo próprio agente (comando `grafico`, determinístico byte a byte).](assets/grafico.svg)

## Exemplo real (demo determinística)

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

Analise seus próprios valores a partir de um arquivo JSON (veja `exemplo/entrada.json`):

```console
./bin/ara1873 prepare exemplo/entrada.json
```

## Como rodar

```console
./bin/ara1873 serve
```

Depois abra http://127.0.0.1:18730 — TypeScript, standard library only, zero dependencies.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1873","porta":18730}`
- `GET /api/demo` → fictional demo items, scores and summary (deterministic, offline).
- `POST /api/prepare` → JSON with the fields above; returns score, band, components, recommendations and derived numbers. Invalid values return `400` with an error code.

## Testes

```console
make check
```

## Privacidade

Tudo roda na sua máquina: sem conta, sem telemetria, sem rede externa, zero dependências (só biblioteca padrão). The server binds only to `127.0.0.1:18730`.

## Limites honestos

O calor do deserto pode matar rápido — siga orientações oficiais de parques e estradas, avise alguém da sua rota e trate cada margem aqui como mínimo, nunca garantia.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
