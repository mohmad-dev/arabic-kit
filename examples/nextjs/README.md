# Next.js example

App Router: a server page rendering money/tafqeet/slug, and
`POST /api/validate` for national ID + mobile (masked response).
Four packages are [publish-first] — see ../README.md.

```bash
npm install && npm run build && npm start
curl -X POST localhost:3000/api/validate -H 'content-type: application/json' \
  -d '{"nationalId":"29901150101234","mobile":"0101 234 5678"}'  # synthetic
```
