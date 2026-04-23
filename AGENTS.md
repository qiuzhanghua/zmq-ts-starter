# AGENTS.md / AGENTS.md

## Commands | 命令

```bash
bun install          # Install dependencies (NOT npm install)
bun run index.ts     # Run the project (NOT node/npx)
```

## Tech Stack | 技术栈

- **Runtime**: Bun (not Node.js) — use `bun` for all commands
- **ZeroMQ**: `zeromq` npm package (native module, may require build tools on some platforms)
- **TypeScript**: Config targets `ESNext`, uses `bun` types

## Project Structure | 项目结构

- `index.ts` — single entry point; runs a PAIR socket demo between two peers
- `package.json` — minimal; no scripts beyond defaults, no tests configured
- No test/lint/typecheck CI configured

## Notes | 备注

- zeromq is a **native addon** — if build errors occur on Windows, ensure MSVC build tools are available
- The `zeromq` package ships pre-built binaries for common platforms; `bun install` handles native rebuilding if needed
- This is a demo/starter project; `index.ts` contains a self-contained peer-to-peer communication example using ZeroMQ's `Pair` socket type
