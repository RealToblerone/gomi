# Infrastructure: One-Command VPS Move

## Prerequisites
- Domain pointed at Cloudflare (DNS only, not proxied for Wisp)
- Hetzner/Racknerd VPS ($5/mo) with Ubuntu 22.04
- Docker installed

## One-Command Deploy
```bash
curl -fsSL https://raw.githubusercontent.com/RealToblerone/gomi/main/infra/deploy.sh | bash -s -- \
  --domain gomi.yourdomain.com \
  --email admin@yourdomain.com
```

## What This Does
1. Installs Docker + Caddy
2. Pulls `ghcr.io/realtoblerone/gomi-wisp:latest`
3. Configures Caddy with HTTP/3, brotli, TLS
4. Sets up systemd service for auto-restart
5. Configures Cloudflare DNS record via API

## Manual Steps (if needed)

### 1. VPS Setup
```bash
apt update && apt install -y docker.io caddy
systemctl enable docker caddy
```

### 2. Caddy Config
```caddy
# /etc/caddy/Caddyfile
gomi.yourdomain.com {
  reverse_proxy localhost:3000 {
    transport http {
      # HTTP/3 support
    }
  }
  encode zstd gzip
  header {
    Strict-Transport-Security "max-age=31536000"
    X-Content-Type-Options "nosniff"
  }
}

# Wisp WebSocket endpoint
wisp.gomi.yourdomain.com {
  reverse_proxy localhost:3000
  encode zstd gzip
}
```

### 3. Run Container
```bash
docker run -d \
  --name gomi-wisp \
  --restart unless-stopped \
  -p 3000:3000 \
  ghcr.io/realtoblerone/gomi-wisp:latest
```

### 4. Cloudflare DNS
- A record: `wisp` → VPS IP (DNS only, not proxied)
- CNAME: `gomi` → `wisp.gomi.yourdomain.com` (proxied OK)

## DNS Swap Steps
1. Deploy to new VPS
2. Test `https://wisp.gomi.yourdomain.com/health`
3. Update Cloudflare A record for `wisp`
4. Wait for DNS propagation (~5 min)
5. Verify frontend works via proxy
6. Update `mirrors.json` with new primary
