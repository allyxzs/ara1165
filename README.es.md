# ARA 1165 — Compañero de Cuidadores

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Hojas de rutina, sombra para descansar.

## Qué hace

Puntúa el equilibrio del día de quien cuida según horas de cuidado, pausas y sueño, sugiere cuántas pausas buscar y lista próximos pasos amables para compartir tareas y proteger el descanso.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (fija, sin conexión)

```text
$ ./bin/ara1165 demo
care_hours=12 breaks=2 sleep=5.5 balance=80 suggested_breaks=6
```

Example input (`exemplo/rotina.json`): `{"careHours": 12, "breaks": 2, "sleep": 5.5}`

## Cómo ejecutar

```sh
./bin/ara1165 demo
./bin/ara1165 routine exemplo/rotina.json
./bin/ara1165 grafico assets/grafico.svg
./bin/ara1165 serve   # http://127.0.0.1:11650
```

## API

GET /api/health, GET /api/demo, POST /api/routine con el JSON de ejemplo. La interfaz web es completa en inglés, portugués y español (selector EN/PT/ES, preferencia guardada en localStorage, inglés por defecto).

## Pruebas

```sh
make check  # pruebas + diff del gráfico determinístico + demo + ejemplo
```

## Privacidad

Local y privado: escucha solo en 127.0.0.1:11650, solo biblioteca estándar, cero dependencias, sin nube, sin telemetría, sin red externa.

## Límites honestos

Límite honesto: esta herramienta local ofrece solo organización general e información en lenguaje sencillo. No sustituye a un profesional de salud, diagnóstico ni tratamiento. Busque atención cualificada ante síntomas, dolor, sangrado, fiebre o urgencia.

## Licencia

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
