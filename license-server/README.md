# License Server (demo)

This folder contains a simple demo license server that can generate and validate license keys for your project.

Features
- /generate : generate a license key for a projectId and buyerEmail
- /validate : validate a provided key and optional projectId

Important notes
- This demo uses SQLite and stores the keys in a local file (license.db). For production use a proper DB like PostgreSQL/MySQL.
- NEVER commit your LICENSE_SECRET to source control. Use environment variables or a secret manager.
- Serve this behind HTTPS in production.

Quick start
1. cd license-server
2. npm install express body-parser sqlite3 dotenv
3. copy .env.example to .env and set LICENSE_SECRET
4. node index.js

Generate a key (example):

curl -X POST http://localhost:4000/generate \
  -H "Content-Type: application/json" \
  -d '{"projectId":"LIVE-pro-call","buyerEmail":"buyer@example.com","days":365}'

Validate a key (example):

curl -X POST http://localhost:4000/validate \
  -H "Content-Type: application/json" \
  -d '{"key":"<PASTE_KEY>","projectId":"LIVE-pro-call"}'
