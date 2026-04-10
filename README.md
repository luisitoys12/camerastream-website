# 🎥 CameraStream — Website

Landing page + sistema de pagos para [CameraStream Android App](https://github.com/luisitoys12/camera-stream-app).

Built with **Next.js 15**, **Stripe**, **Supabase**, **TailwindCSS**.

## 🚀 Deploy en Vercel (5 minutos)

```bash
npm install
npm run dev
```

Ve a [vercel.com](https://vercel.com), conecta este repo y añade las env vars.

## ⚙️ Variables de entorno

Copia `.env.local.example` a `.env.local` y rellena:

```bash
cp .env.local.example .env.local
```

| Variable | Descripción |
|----------|-------------|
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Tu clave pública de Stripe |
| `STRIPE_SECRET_KEY` | Tu clave secreta de Stripe |
| `STRIPE_WEBHOOK_SECRET` | Secret del webhook (Stripe Dashboard) |
| `NEXT_PUBLIC_PRICE_STARTER` | `price_1TKVFfF53SSveabWNmIfZHqQ` |
| `NEXT_PUBLIC_PRICE_PRO` | `price_1TKVFvF53SSveabWmNZOjsJY` |
| `NEXT_PUBLIC_PRICE_AGENCY` | `price_1TKVG0F53SSveabWF8e5ISOX` |
| `NEXT_PUBLIC_SUPABASE_URL` | URL de tu proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave anon de Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role para webhooks |

## 💳 Stripe configurado

Productos y precios ya creados en Stripe (`acct_1Nx1OAF53SSveabW`):

| Plan | Precio | Price ID |
|------|--------|----------|
| Starter | $9.99/mes | `price_1TKVFfF53SSveabWNmIfZHqQ` |
| Pro | $24.99/mes | `price_1TKVFvF53SSveabWmNZOjsJY` |
| Agency | $79.99/mes | `price_1TKVG0F53SSveabWF8e5ISOX` |

## 🗄️ Supabase

Ejecuta `supabase/schema.sql` en tu SQL editor para crear las tablas.

## 🌐 Páginas

- `/` — Landing page principal
- `/pricing` — Página de precios con FAQ
- `/success` — Confirmación de pago
- `/api/checkout` — POST endpoint para crear sesión Stripe
- `/api/webhook` — Webhook de Stripe (activar/cancelar plans)

## 🔗 Webhook Stripe

En producción, configura el webhook en [Stripe Dashboard](https://dashboard.stripe.com/webhooks):
- URL: `https://tu-dominio.vercel.app/api/webhook`
- Eventos: `checkout.session.completed`, `customer.subscription.deleted`, `invoice.payment_failed`
