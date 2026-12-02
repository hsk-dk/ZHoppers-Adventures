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

## Trin for trin hos dig (Proxmox + nginx i DMZ + Cloudflare)
1. **Ny LXC på Proxmox** (Debian 12, 1 CPU, 256 MB RAM, 2 GB disk). Sæt VLAN-tag 30 på net0 (DMZ) og giv den en fast IP via DHCP-reservation, fx `10.0.30.40` (vælg en ledig). Installér Docker i containeren, og slå "nesting" til i LXC'ens Options > Features.
2. **Start serveren** i containeren (se "Kør den" ovenfor).
3. **UniFi:** serveren ligger selv i DMZ (VLAN 30) ligesom nginx, så der skal normalt ingen ny regel til. Tjek, at nginx (`10.0.30.30`) kan nå serverens IP på port 8787. Ligger serveren i et andet VLAN, så lav en ALLOW-regel Dmz -> det VLAN fra `10.0.30.30` til port 8787.
4. **nginx-site** (på nginx-LXC'en, tilføj i `nginx_sites` og kør Ansible som sædvanligt):
```
server {
    listen 443 ssl;
    server_name zhopper.useful.dk;
    # brug samme ssl_certificate-linjer som dine andre sites
    location / {
        proxy_pass http://10.0.30.40:8787;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Upgrade $http_upgrade;       # klar til WebSocket senere
        proxy_set_header Connection "upgrade";
    }
}
```
5. **Cloudflare DNS:** opret en proxied post `zhopper` -> samme mål som dine andre sites (Full strict som de øvrige).
6. Test: `https://zhopper.useful.dk/health` skal give `{"ok":1,...}`. Åbn derefter `https://zhopper.useful.dk` for at spille.
7. (Valgfrit) Tilføj en monitor i Uptime Kuma på `/health`.

Spillet bruger WebRTC mellem spillerne, så serveren skal ikke have WebSocket endnu. Headerne er med, så en senere relay-server kan bruge samme opsætning.

## Alternativ: på din eksisterende Docker-server (10.0.1.29)
nginx må kun nå bestemte porte på den server (3000, 3001, 5006, 9444, 18000, 18080), og 3000/3001 er optaget. Brug fx **18080**:
1. Tjek at den er ledig: `ss -tlnp | grep 18080` (ingen linjer = ledig; ellers prøv 18000).
2. På serveren:
   ```
   git clone https://github.com/hsk-dk/ZHoppers-Adventures
   cd ZHoppers-Adventures/server
   HOST_PORT=18080 docker compose up -d --build
   ```
   Test fra din pc: `http://10.0.1.29:18080/health`.
3. nginx-site som ovenfor, men `proxy_pass http://10.0.1.29:18080;`. Ingen ny UniFi-regel, fordi porten allerede er tilladt.
4. Cloudflare DNS-post `zhopper` som dine andre sites, og test `https://zhopper.useful.dk/health`.
Opdatér senere med `git pull && HOST_PORT=18080 docker compose up -d --build`.
