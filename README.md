---
TODO

Network / Data Transfer

- Reduce payload size for current track fetch 5 tracks -- currently pulling 15,802 kB over 10.10s
- Investigate replacing base64-encoded audio with direct streaming from S3-backed object storage

- Enable gzip/Brotli compression via Content Encoding headers and Accept Encoding

- Migrate audio file delivery to pre-signed S3 URLs to offload bandwidth from the application server

- Profile waterfall in DevTools to isolate whether bottleneck is TTFB, content download, or serialization overhead


Backend / API Infrastructure

- Implement a WebSocket or HTTP-based ping/heartbeat mechanism for the Modal-hosted music generation API
- Keep warm containers alive to eliminate cold start latency

- Define a /health or /ping endpoint with a lightweight response contract


Frontend / Build Pipeline

- Audit and prune unused frontend dependencies --npx depcheck, bundle analyzer

- Evaluate replacing heavy libraries with lighter alternatives (or native APIs)
---
