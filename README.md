# Tilmoch — frontend

Ko'p tilli tarjima lug'ati. Vite + React 19 + TypeScript, Tailwind CSS v4, react-router, axios.
Backend: `../imtixon` (NestJS + Prisma).

## Ishga tushirish

```bash
# 1. Backend (imtixon papkasida). Shell'da PORT o'rnatilgan bo'lsa, uni aniq bering:
PORT=3000 pnpm start:dev

# 2. Frontend (shu papkada)
cp .env.example .env
npm install
npm run dev             # http://localhost:5173
```

`npm run build` — production build, `npm run lint` — ESLint.

## .env

```
VITE_API_URL=http://localhost:3000/api
VITE_LOGIN=admin
VITE_PASSWORD=admin123
```

`VITE_LOGIN` va `VITE_PASSWORD` faqat kirish formasidagi boshlang'ich qiymat — avtomatik kirish yo'q.
`VITE_` bilan boshlangan o'zgaruvchilar brauzerga ochiq chiqadi, shuning uchun bu usul faqat lokal rivojlantirish uchun.
`.env` git'ga tushmaydi, faqat `.env.example`.

## Tuzilma

- `src/main.tsx` — faqat route'lar ro'yxati
- `src/features/common` — `api.ts` (axios, token, 401), `MainLayout` (token tekshiruvi shu yerda), `ErrorPage`, `AuthContext`
- `src/features/{auth,home,search,words,lists}` — `pages/` va `components/`
- Ma'lumotlar komponent ichida `useState` + `useEffect` + `api.get` bilan olinadi, formalar oddiy `<form onSubmit>`

## Admin panel (`/admin`)

- Kirish: SUPERADMIN va ADMIN — hamma bo'lim; TEACHER — Umumiy ko'rinish, So'zlar, Lug'atlar va tillar, Lug'at tuzilmasi; STUDENT saytga qaytariladi.
- Rol tekshiruvi: `admin/components/RequireRole.tsx`, qolip: `admin/components/AdminLayout.tsx` (o'z token tekshiruvi bor).
- Papkalar: `admin/pages` (sahifalar), `admin/ui` (umumiy tugma, maydon, karta, shakl), `admin/{dictionaries,structure,words,editor,users,roles,overview}` (bo'lim komponentlari).
- Shakllar `ui/FormCard.tsx` / `ui/InlineForm.tsx` orqali: yuborishda tugma bloklanadi, backend `message` qizil matn bo'lib chiqadi.
- O'chirish har doim tasdiq so'raydi (`ui/DeleteButton.tsx`).
- Backend cheklovlari: so'z turi/mavzu bo'yicha so'z filtri, saralash, fayl yuklash yo'q; `PATCH /words/:id` lug'atni o'zgartirmaydi; tizim rollarini o'chirishdan himoyani frontend qiladi.
