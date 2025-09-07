'use client'

import { useState } from 'react'
import { Button } from '@a33/ui/button'
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@a33/ui/card'
import { Input } from '@a33/ui/input'
import { Label } from '@a33/ui/label'
import Link from 'next/link'
import { signUpAction } from './sign-up-action'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@a33/ui/dialog'

export default function SignUp() {
	const [showDialog, setShowDialog] = useState(false)

	const handleSignUp = async (formData: FormData) => {
		await signUpAction(formData)
		setShowDialog(true)
	}

	return (
		<div
			className="flex flex-col items-center justify-center px-4 md:px-6"
			style={{ minHeight: 'calc(100dvh - 64px)' }}
		>
			<div className="max-w-md w-full space-y-6">
				<div className="text-center space-y-2">
					<h1 className="text-3xl font-bold tracking-tight text-dark-green">
						Welcome to Grief Lift
					</h1>
					<p className="text-muted-foreground">
						Sign Up to get started for free
					</p>
				</div>
				<Card className="shadow-md">
					<CardHeader>
						<CardTitle>Sign Up</CardTitle>
					</CardHeader>
					<CardContent>
						<form action={handleSignUp} className="space-y-4">
							<div className="grid gap-2">
								<Label htmlFor="email">Email</Label>
								<Input
									id="email"
									type="email"
									name="email"
									placeholder="Enter your email"
									required
								/>
							</div>
							<div className="grid gap-2">
								<Label htmlFor="password">Password</Label>
								<Input
									id="password"
									type="password"
									name="password"
									placeholder="Enter your password"
									required
								/>
							</div>
							<Button type="submit" className="w-full">
								Sign Up
							</Button>
						</form>
					</CardContent>
					<CardFooter className="flex justify-center">
						<div>
							Already have an account?{' '}
							<Link className="underline" href="/signin">
								Sign in
							</Link>
						</div>
					</CardFooter>
				</Card>
			</div>
			<Dialog open={showDialog} onOpenChange={setShowDialog} className="text-dark-green">
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Check Your Email</DialogTitle>
					</DialogHeader>
					<p>Please check your email to verify your account and log in.</p>
					<Button onClick={() => setShowDialog(false)}>Close</Button>
				</DialogContent>
			</Dialog>
		</div>
	)
}
