# LocalSVN - Edge Connectivity Engine

LocalSVN is a modern edge tunneling solution (similar to ngrok/frp) designed for developers. It includes a high-performance Go backend and a sleek "Industrial Bento" Dashboard.

## Project Structure

- **core/**: The backend logic written in Go (uses `frp` library).
- **dashboard/**: The frontend admin UI (Next.js + Tailwind v4).
- **localsvn.exe**: The compiled single-binary application.
- **build.bat**: One-click build script.
- **DEPLOY_GUIDE.md**: Instructions for setting up your own Gateway Server (Zero-Cost strategy included).
- **_archive/**: Legacy code and experiments (not used in production).

## How to Build

We have streamlined the build process into a single script:

```bash
./build.bat
```

This will:
1. Build the Next.js Dashboard (Static Export).
2. Embed the UI assets into the Go binary.
3. Compile `localsvn.exe`.

## How to Run

```bash
# Start Client
localsvn.exe 8080

# Access Dashboard
http://localhost:3001
```

## Deployment

See [DEPLOY_GUIDE.md](./DEPLOY_GUIDE.md) for details on setting up your own Gateway Server using free cloud credits.
