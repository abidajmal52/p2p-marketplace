# Codespaces Deployment

Set these environment variables in `.env.local` or GitHub Codespaces secrets:

```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/p2p_rental
REDIS_URL=redis://localhost:6379
S3_ENDPOINT=http://localhost:9000
S3_ACCESS_KEY=minioadmin
S3_SECRET_KEY=minioadmin
S3_BUCKET=p2p-private
BD_SMS_API_KEY=
BD_SMS_API_URL=
PAYMENT_WEBHOOK_SECRET=
SSL_COMMERZ_STORE_ID=
SSL_COMMERZ_STORE_PASSWORD=
```

Run `npm install`, `npx prisma migrate dev`, `npm run dev`, and `npx playwright test`.
