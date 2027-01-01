# Pizza yetkazib berish: Telegram bot, Mini App va Admin Panel

## 1. GitHub'ga yuklash

1. ZIP faylni kompyuteringizda oching (Extract / Распаковать).
2. [github.com/new](https://github.com/new) ga kiring. Repository name: `pizza-loyiha`. **Private** ni tanlang va **Create repository** ni bosing.
3. Ochilgan sahifada **uploading an existing file** havolasini bosing.
4. `pizza-loyiha` papkasining **ichiga** kiring, hamma fayl va papkalarni belgilab (Ctrl+A), GitHub sahifasiga sudrab tashlang. Chrome yoki Edge'dan foydalaning.
5. Yuklanib bo'lgach, **Commit changes** ni bosing.

GitHub'ning birinchi sahifasida `package.json`, `src`, `api`, `mini-app` ko'rinib turishi kerak. Ular boshqa papka ichida bo'lsa, Vercel loyihani topa olmaydi.

## 2. Vercel'ga ulash

1. [vercel.com/new](https://vercel.com/new) ga kiring va `pizza-loyiha` yonidagi **Import** ni bosing.
2. **Environment Variables** bo'limiga shularni qo'shing:

| Key | Value |
| --- | --- |
| `BOT_TOKEN` | BotFather bergan token |
| `ADMIN_PASSWORD` | Admin Panel paroli. Uzun va boshqa joyda ishlatilmagan bo'lsin (kamida 8 belgi, 16 tasi yaxshiroq) |
| `BRAND_NAME` | Pitseriyangiz nomi |

3. Boshqa sozlamalarga tegmang, **Deploy** ni bosing.

## 3. Bazani ochish

1. Vercel'da loyihangizni oching va **Storage** bo'limiga kiring.
2. **Create Database** → **Prisma Postgres** ni tanlang. Region: mijozlaringizga yaqini, tarif: **Free**.
3. Bazani `pizza-loyiha` loyihasiga ulang (**Connect**). `DATABASE_URL` o'zi qo'shiladi.
4. **Deployments** bo'limida oxirgi deploy yonidagi **⋯** → **Redeploy** ni bosing.

Shu Redeploy vaqtida jadvallar yaratiladi, 4 ta pizza qo'shiladi va bot saytga ulanadi. Terminalda hech narsa yozish shart emas.

## 4. Tekshirish

1. Telegram'da botingizni oching, `/start` ni bosing va sinov buyurtmasi bering.
2. Brauzerda `https://SIZNING-MANZILINGIZ.vercel.app/admin/` ni oching va parolingiz bilan kiring. Buyurtma ro'yxatda turgan bo'lishi kerak.

## Muammo chiqsa

| Muammo | Yechim |
| --- | --- |
| Bot javob bermayapti | Admin Panel → **Bot** → **Botni ulash** |
| "Sayt manzili topilmadi" | Vercel'da `PUBLIC_URL` nomli o'zgaruvchi qo'shing, qiymati `https://SIZNING-MANZILINGIZ.vercel.app`, keyin Redeploy |
| Menyu ochilmadi | Baza loyihaga ulanganini tekshiring, keyin Redeploy |
| Parolni yoki tokenni o'zgartirdingiz | Redeploy qiling, bo'lmasa eskisi ishlayveradi |

## Nimani qayerdan o'zgartirish mumkin

- **Pizza, narx, rasm:** Admin Panel → Mahsulotlar.
- **Kola narxi:** `src/config/default.js`.
- **Boshlang'ich 3 ta slayd matni:** `mini-app/src/pages/Onboarding.jsx`.

Faylni GitHub'da qalam belgisi orqali o'zgartirib, **Commit changes** ni bossangiz, Vercel saytni o'zi yangilaydi.
