# zmq-ts-starter

A ZeroMQ PAIR socket communication demo built with Bun and TypeScript.

## Prerequisites

- [Bun](https://bun.sh) (v1.3.12 or compatible)
- On Windows: MSVC build tools may be required for the zeromq native module

## Setup

```bash
bun install
```

## Run

```bash
bun run index.ts
```

The demo starts two peer processes that exchange 5 messages each over a TCP PAIR socket on port 5555.

## Tech Stack

| Component | Details |
|-----------|---------|
| Runtime | Bun |
| Language | TypeScript (ESNext) |
| Messaging | ZeroMQ (`zeromq` npm package) |
| Socket Type | PAIR (bi-directional, connected) |

## Project Structure

```
.
├── index.ts        # Entry point — runs PAIR socket demo
├── package.json    # Dependencies and scripts
├── tsconfig.json   # TypeScript config (bundler mode)
└── AGENTS.md       # Agent instructions (English/Chinese)
```
