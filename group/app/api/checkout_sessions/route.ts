import next from 'next'
import { NextResponse, type NextRequest } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
	typescript: true,
	apiVersion: '2024-06-20',
})

export async function POST() {
  try {
    const headersList = await headers()
    const origin = headersList.get('origin')

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
		line_items: [
			{
			  // Provide the exact Price ID (for example, price_1234) of the product you want to sell
			  price: 'price_1RG28BCIDOo2W9ckMj36NsQr',
			  quantity: 1,
			},
		  ],
      mode: 'payment',
	  customer_email: 'jweidenfeld@grieflift.org',
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?canceled=true`,
    });
    return NextResponse.redirect(session.url, 303)
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: err.statusCode || 500 }
    )
  }
}
