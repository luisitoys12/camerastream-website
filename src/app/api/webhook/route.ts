import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err) {
    return NextResponse.json({ error: 'Webhook inválido' }, { status: 400 })
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.CheckoutSession
      console.log('✅ Suscripción creada:', session.customer_email)
      // TODO: Guardar en Supabase: activar plan del usuario
      // await supabase.from('subscriptions').upsert({ email: session.customer_email, plan: ... })
      break
    }
    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription
      console.log('❌ Suscripción cancelada:', sub.id)
      // TODO: Desactivar plan en Supabase
      break
    }
    case 'invoice.payment_failed': {
      console.log('⚠️ Pago fallido:', event.data.object)
      // TODO: Notificar al usuario
      break
    }
  }

  return NextResponse.json({ received: true })
}
