import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-01-27.acacia',
})

export const PLANS = {
  starter: {
    name: 'Starter',
    priceId: process.env.NEXT_PUBLIC_PRICE_STARTER!,
    price: 9.99,
  },
  pro: {
    name: 'Pro',
    priceId: process.env.NEXT_PUBLIC_PRICE_PRO!,
    price: 24.99,
  },
  agency: {
    name: 'Agency',
    priceId: process.env.NEXT_PUBLIC_PRICE_AGENCY!,
    price: 79.99,
  },
} as const
