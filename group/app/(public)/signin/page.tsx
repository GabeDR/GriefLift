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
import { signInAction } from '../../actions'

export default function SignIn() {
	return (
		<div
			className="flex flex-col items-center justify-center px-4 md:px-6"
			style={{ minHeight: 'calc(100dvh - 64px)' }}
		>
			<div className="max-w-md w-full space-y-6">
				<div className="text-center space-y-2">
					<h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
				</div>
				<Card>
					<CardHeader>
						<CardTitle>Sign In</CardTitle>
					</CardHeader>
					<CardContent>
						<form className="space-y-4">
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
							<Button
								type="submit"
								className="w-full"
								formAction={signInAction}
							>
								Sign In
							</Button>
						</form>
					</CardContent>
					<CardFooter className="flex justify-center">
						<div>
							Don't have an account?{' '}
							<Link className="underline" href="/signup">
								Sign up
							</Link>
						</div>
					</CardFooter>
				</Card>
			</div>
		</div>
	)
}
