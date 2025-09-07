import { createServerClient } from '@supabase/ssr'
import { type NextRequest, NextResponse } from 'next/server'
export const updateSession = async (request: NextRequest) => {
	try {
		// Create an unmodified response
		let response = NextResponse.next({
			request: {
				headers: request.headers,
			},
		})

		const supabase = createServerClient<Database>(
			process.env.NEXT_PUBLIC_SUPABASE_URL!,
			process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
			{
				cookies: {
					getAll() {
						return request.cookies.getAll()
					},
					setAll(cookiesToSet) {
						cookiesToSet.forEach(({ name, value }) =>
							request.cookies.set(name, value),
						)
						response = NextResponse.next({
							request,
						})
						cookiesToSet.forEach(({ name, value, options }) =>
							response.cookies.set(name, value, options),
						)
					},
				},
			},
		)

		// This will refresh session if expired - required for Server Components
		await supabase.auth.refreshSession()

		return response
	} catch (error) {
		console.error('Error updating session:', error)
		return NextResponse.next()
	}
}

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl

	// Allow access to the root route
	if (pathname === '/') {
		return NextResponse.next()
	}

	// Call the updateSession function for other routes
	return updateSession(request)
}

export const config = {
	matcher: '/:path*',
}
