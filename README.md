# RTN Support

Premium React + Express digital service marketplace with wallet balance, manual bKash deposit approval, referral bonus, task submission, notices, live chat and admin panel.

## Run locally

```bash
npm install
npm run build
npm run start
```

Open `http://localhost:3000`.

Admin route: `http://localhost:3000/admn`

Demo credentials:

- Admin: `01700000000` / `admin`
- User: `01800000000` / `user123`
- Admin entry password: `2026`

## Deploy

GitHub Pages alone cannot run the Express API. Upload this repository to GitHub, then deploy to a Node host such as Vercel, Railway, Render or VPS.

Build command: `npm run build`
Start command: `npm run start`
