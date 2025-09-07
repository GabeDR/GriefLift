import { redirect } from 'next/navigation'

export default async function Return({
	searchParams: { session_id: sessionId },
}: { searchParams: { session_id?: string } }) {
	const { status, customerEmail } = await fetch(
		`/api/checkout_sessions?session_id=${sessionId}`,
		{
			method: 'GET',
		},
	)
		.then((res) => res.json())
		.then((data) => ({
			status: data.status,
			customerEmail: data.customer_email,
		}))

	if (status === 'open') {
		redirect('/')
	}

	return status === 'complete' ? (
		<section id="success">
			<p>
				We appreciate your business! A confirmation email will be sent to{' '}
				{customerEmail}. If you have any questions, please email{' '}
				<a href="mailto:orders@example.com">orders@example.com</a>.
			</p>
		</section>
	) : null
}
