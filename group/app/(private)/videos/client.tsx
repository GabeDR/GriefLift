'use client'

import { signOutAction } from '@/app/actions'

export function SignOutButton() {
	return (
		<button type="button" onClick={() => signOutAction()}>
			hello
		</button>
	)
}
