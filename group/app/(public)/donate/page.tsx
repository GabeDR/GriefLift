import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)


export default async function IndexPage({ searchParams }) {
	const { canceled } = await searchParams

	if (canceled) {
		console.log(
			'Order canceled -- continue to shop around and checkout when you’re ready.'
		)
	}
	return (
		<form action="/api/checkout_sessions" method="POST">
			<section>
				<button type="submit" role="link">
					Checkout
				</button>
			</section>
		</form>
	)
}