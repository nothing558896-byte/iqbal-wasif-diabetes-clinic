# Iqbal Wasif Diabetes Clinic — Website Code

Dr Wasif Iqbal Diabetes Clinic (Jampur & DG Khan) — online token booking, admin register, token system.

## Is code mein kya hai

- **Patient site:** Book Online Token sab se upar, sequential token 11 se shuru (pehle 10 online nahi), Jampur 60/day, DG Khan 50/day, token ke saath time, full-screen live display, phone se token check, Urdu / English / Mix language, welcome splash with falling flowers, Tests & Sugar Guide + Report Value Checker, Doctor & Clinic, DG Khan live location, draggable floating **Guider** (mic + speak), Day/Month/Year date boxes.
- **Admin:** Gmail + password login (sirf drwasifdiabetes@gmail.com), Remember Me, Forgot Password → 6-digit OTP (10 min) → new password, totals/booked/attended, token register, walk-in add, time change, editable Time Table, green/red token switches, History button, visit flow BLACK → RED → GREEN, Nahi Aaye / Shukriya WhatsApp/SMS greetings.
- **Server:** Node + Express + Postgres (Neon). Data sirf server par save hota hai.

## Step 1 — GitHub par upload karein (phone se)

1. GitHub repository kholein: `github.com/nothing558896-byte/iqbal-wasif-diabetes-clinic`
2. **Add file → Upload files** dabayein.
3. Is ZIP ki saari files select karke upload karein (ZIP ko extract karke — ZIP file khud upload na karein).
4. **Commit changes** dabayein.

## Step 2 — Admin password ka hash banayein

Apne computer par (ya Render Shell mein):

```bash
npm install
npm run gen-hash -- "ApnaNayaPassword"
```

Jo lambi line milegi ( `$2a$10$...` ), wohi **ADMIN_PASSWORD_HASH** hai. Password kisi file ya chat mein mat likhein — sirf hash Render mein lagayein.

## Step 3 — Render par deploy karein

1. [render.com](https://render.com) → **New + → Web Service** → GitHub repository `iqbal-wasif-diabetes-clinic` chunein.
2. Ya: is repo mein `render.yaml` hai — Render → **New + → Blueprint** → repository chunein, woh khud service bana dega.
3. Environment variables lagayein (Render → service → Environment → Add):

| Key | Value |
|---|---|
| `DATABASE_URL` | Neon se copy karein (Neon → Dashboard → Connection string) — **yeh kisi ko mat bhejein, is mein password hota hai** |
| `ADMIN_EMAIL` | `drwasifdiabetes@gmail.com` |
| `ADMIN_PASSWORD_HASH` | Step 2 wala hash |
| `SESSION_SECRET` | koi lambi random line |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | `drwasifdiabetes@gmail.com` |
| `SMTP_PASS` | Gmail **App Password** (Gmail → Security → 2-Step Verification → App passwords) — apna normal Gmail password NAHI |
| `SMTP_FROM` | `drwasifdiabetes@gmail.com` |

4. **Deploy** dabayein. Kuch minute mein link milega, jaise: `https://iqbal-wasif-diabetes-clinic.onrender.com`
5. Woh link kholein, booking test karein, phir Admin Login test karein.

> Free plan par site 15 minute idle ke baad so jati hai, pehli dafa khulne mein ~1 minute lag sakta hai. Lambi muddat ke liye paid plan (~$7/month) behtar hai.

## Step 4 — Google par layein

1. [search.google.com/search-console](https://search.google.com/search-console) kholein, apna Render link add karein.
2. Sitemap submit karein: `https://<aapka-link>/sitemap.xml` (agar na ho to sirf link submit karein).
3. URL Inspection → **Request indexing** dabayein. Google par aane mein kuch din lag sakte hain.

## Zaroori baatein

- Koi bhi password, OTP ya Neon connection string is repo mein NAHI hai — aur kabhi add mat karein.
- DG Khan Time Table mein ek overlap hai (4:30–5:30 phir 5:00–6:00) — admin Time Table mein ja kar doosra block 5:30–6:00 kar dein agar wohi sahi hai.
- Token 35 ka time chart mein 7:00–8:00 PM hai — agar 7:30–8:30 PM sahi hai to Time Table mein badal dein.
