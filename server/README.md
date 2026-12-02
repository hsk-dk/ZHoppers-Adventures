# ZHoppers server (til din egen Proxmox)

Serveren gør to ting:
1. Den giver spillerne en **6-cifret kode**, så de kan finde hinanden (en lille telefonbog, der glemmer koden efter 10 minutter).
2. Den kan også **vise selve spillet**, så alle bare åbner `https://zhopper.useful.dk`.

Spildata går direkte mellem spillerne og ikke gennem serveren.

## Kør den (i en LXC-container eller VM med Docker)
```
git clone https://github.com/hsk-dk/ZHoppers-Adventures
cd ZHoppers-Adventures/server
docker compose up -d --build
```
Test: åbn `http://<serverens-ip>:8787/health`. Der skal stå `{"ok":1,...}`.
Uden Docker går det også med Node 18+: `cd server && mkdir public && cp ../index.html ../three.min.js public/ && node server.js`.

## Gør den nået udefra med https
Spillet kræver **https**. Vælg én af disse:
- **Reverse proxy** (fx Nginx Proxy Manager eller Caddy): peg `zhopper.useful.dk` videre til `<serverens-ip>:8787` og slå SSL/Let's Encrypt til. Åbn port 80 og 443 i routeren til proxyen.
  Caddy-eksempel (`Caddyfile`): `zhopper.useful.dk { reverse_proxy 127.0.0.1:8787 }`
- **Cloudflare Tunnel** (ingen åbne porte): `cloudflared tunnel` med `zhopper.useful.dk` -> `http://localhost:8787`.

## Opdatér spillet
`git pull && docker compose up -d --build`

## Indstillinger
- `PORT` (standard 8787)
- `ALLOW_ORIGIN` (standard `*`, kan sættes til `https://zhopper.useful.dk`)
