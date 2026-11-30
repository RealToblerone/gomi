# DNS Swap Procedure

## When to Swap
- Moving from Fly.io to self-hosted VPS
- Changing regions
- Emergency failover

## Steps

### 1. Prepare New Endpoint
- Deploy Wisp server to new VPS
- Verify `https://wisp-new.gomi.example.com/health` returns 200
- Test proxy through new endpoint manually

### 2. Update Cloudflare DNS
```bash
# Via Cloudflare API
curl -X PUT "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records/$RECORD_ID" \
  -H "Authorization: Bearer $CF_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"type":"A","name":"wisp","content":"NEW_VPS_IP","ttl":60,"proxied":false}'
```

### 3. Verify Propagation
```bash
dig wisp.gomi.example.com +short
# Should return new IP within 5 minutes
```

### 4. Test Full Stack
```bash
# Test proxy through new node
curl -x https://wisp.gomi.example.com https://example.com
```

### 5. Update mirrors.json
```json
{
  "mirrors": [
    {"url": "https://gomi.pages.dev", "label": "GitHub Pages", "healthy": true},
    {"url": "https://gomi.netlify.app", "label": "Netlify", "healthy": true},
    {"url": "https://gomi.vercel.app", "label": "Vercel", "healthy": true},
    {"url": "https://wisp.gomi.example.com", "label": "Primary Wisp", "healthy": true}
  ]
}
```

### 6. Rollback Plan
Keep old DNS record as backup for 24h:
```bash
# Quick rollback
curl -X PUT ... -d '{"content":"OLD_VPS_IP"}'
```

## Automation
The `deploy-server.yml` workflow can be extended to:
1. Deploy to new VPS via SSH
2. Health check
3. Update Cloudflare DNS via API
4. Update mirrors.json
5. Create GitHub Release with portal.html
