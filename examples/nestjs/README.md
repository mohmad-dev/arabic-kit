# NestJS example

`POST /validate` (national ID + mobile, masked response) and `GET /invoice`
(money totals + tafqeet + slug). Four packages are [publish-first] — see
../README.md. Synthetic data only.

```bash
npm install && npm run build && npm start   # PORT env, default 3210
curl localhost:3210/invoice
```
