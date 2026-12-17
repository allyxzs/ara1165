# ARA 1165 — Companheiro de Cuidadores

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Folhas de rotina, sombra para descansar.

## O que faz

Pontua o equilíbrio do dia de quem cuida a partir de horas de cuidado, pausas e sono, sugere quantas pausas buscar e lista próximos passos gentis para dividir tarefas e proteger o descanso.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (fixa, offline)

```text
$ ./bin/ara1165 demo
care_hours=12 breaks=2 sleep=5.5 balance=80 suggested_breaks=6
```

Example input (`exemplo/rotina.json`): `{"careHours": 12, "breaks": 2, "sleep": 5.5}`

## Como rodar

```sh
./bin/ara1165 demo
./bin/ara1165 routine exemplo/rotina.json
./bin/ara1165 grafico assets/grafico.svg
./bin/ara1165 serve   # http://127.0.0.1:11650
```

## API

GET /api/health, GET /api/demo, POST /api/routine com o JSON de exemplo. A interface web é completa em inglês, português e espanhol (seletor EN/PT/ES, preferência salva em localStorage, inglês padrão).

## Testes

```sh
make check  # testes + diff do gráfico determinístico + demo + exemplo
```

## Privacidade

Local e privado: escuta só em 127.0.0.1:11650, só biblioteca padrão, zero dependências, sem nuvem, sem telemetria, sem rede externa.

## Limites honestos

Limite honesto: esta ferramenta local oferece apenas organização geral e informação em linguagem simples. Não substitui profissional de saúde, diagnóstico ou tratamento. Procure atendimento qualificado em caso de sintomas, dor, sangramento, febre ou urgência.

## Licença

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
