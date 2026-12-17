# ARA 1165 — Caregiver Companion

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Leaves of routine, shade for rest.

## What it does

Scores the balance of a caregiver's day from care hours, breaks and sleep, suggests how many breaks to aim for, and lists gentle next steps to share tasks and protect rest.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (fixed, offline)

```text
$ ./bin/ara1165 demo
care_hours=12 breaks=2 sleep=5.5 balance=80 suggested_breaks=6
```

Example input (`exemplo/rotina.json`): `{"careHours": 12, "breaks": 2, "sleep": 5.5}`

## Run

```sh
./bin/ara1165 demo
./bin/ara1165 routine exemplo/rotina.json
./bin/ara1165 grafico assets/grafico.svg
./bin/ara1165 serve   # http://127.0.0.1:11650
```

## API

GET /api/health, GET /api/demo, POST /api/routine with the example JSON. The web UI is complete in English, Portuguese and Spanish (EN/PT/ES selector, preference saved in localStorage, English by default).

## Tests

```sh
make check  # tests + deterministic chart diff + demo + example
```

## Privacy

Local and private: binds only to 127.0.0.1:11650, standard library only, zero dependencies, no cloud, no telemetry, no external network.

## Honest limits

Honest limit: this local tool offers general organization and plain-language information only. It does not replace a health professional, diagnosis, or treatment. Seek qualified care for symptoms, pain, bleeding, fever, or urgent concerns.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
