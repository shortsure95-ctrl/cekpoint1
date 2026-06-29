# RTN Support — Updated Premium UI

এই ZIP-এ RTN Support ওয়েবসাইটের UI নতুন করে premium/mobile-first করা হয়েছে। বিদ্যমান wallet, deposit approve, product/stock, referral, task submit, notice, live chat এবং admin panel logic রাখা হয়েছে।

## কী কী আপডেট করা হয়েছে

- Premium mobile-first user UI
- Clean sticky header with balance, WhatsApp group, Add Balance, Admin button
- Modern product/service cards with stock badge, price and buy button
- Beautiful quick links: Token to Code, 2FA Code, WhatsApp Group
- Red/pink Add Balance modal with bKash number, min deposit, TxID, screenshot field, ledger history
- Task Submit page redesign with 2FA Setup Task and 3 Day Old Task
- Safe notice card and guide video section
- Admin dashboard redesign with KPI cards, deposit approve table, product/stock management, users, task, notice, settings and referral tree view
- Mobile bottom navigation fixed and polished
- Basic SEO metadata updated

## Local preview চালানোর নিয়ম

```bash
npm install
npm run build
npm run start
```

তারপর ব্রাউজারে খুলুন:

```text
http://localhost:3000
```

Admin route:

```text
http://localhost:3000/admn
```

Demo login:

```text
Admin: 01700000000 / admin
User: 01800000000 / user123
Admin entry password: 2026
```

## GitHub/Vercel deploy

শুধু GitHub Pages-এ দিলে API/backend কাজ করবে না, কারণ এই project Express server ব্যবহার করে। GitHub repository upload করে Vercel/Railway/Render/Node hosting-এ deploy করুন।

Vercel/Node command:

```bash
npm install
npm run build
npm run start
```

Production start file:

```text
dist/server.cjs
```

## Important

এই version-এ UI এবং text নিরাপদভাবে digital service/stock item হিসেবে রাখা হয়েছে। Password/OTP/private 2FA code/unauthorized account credential সংগ্রহ বা বিক্রির wording রাখা হয়নি।
