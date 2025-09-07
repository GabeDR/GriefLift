import { createClient } from '@/utils/supabase/server'
import { UnderlineLink } from '@a33/ui/underline-link'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import type { ReactNode } from 'react'

export default async function ChatLayout({
	children,
	params: { channel },
}: { children: ReactNode; params: { channel?: string } }) {
	const supabase = createClient()
	const {
		data: { user },
	} = await supabase.auth.getUser()

	if (!user) {
		return redirect('/signin')
	}

	const { data } = await supabase.from('channels').select('*')

	return (
		<div className="max-h-screen flex flex-col md:grid md:grid-cols-max-1fr md:grid-rows-max-1fr gap-4 p-4">
			<header className="bg-white/80 shadow-sm h-20 flex items-center col-span-2 p-4 rounded-lg">
				<h1 className="text-4xl font-semibold text-dark-green">Chat</h1>
			</header>
			<nav className="lg:w-72 flex-shrink-0 bg-white/80 p-6 rounded-lg shadow flex-col flex gap-4">
				<h2 className="text-2xl font-medium text-dark-green">Channels</h2>
				<div className="overflow-x-scroll">
					<ul className="flex flex-row md:flex-col h-full gap-4">
						{data?.map((channel) => (
							<li key={channel.slug}>
								<UnderlineLink
									hoverOnly="false"
									href={`/chat/${channel.id}`}
									className={`block rounded-md text-lg font-medium p-2 ${
										channel.slug === channel
											? 'bg-indigo-100 text-dark-green'
											: 'text-dark-green hover:bg-gray-50 hover:text-indigo-900'
									}`}
								>
									{channel.slug}
								</UnderlineLink>
							</li>
						))}
					</ul>
				</div>
			</nav>
			<div className="grid grid-rows-max-1fr-max grid-cols-1 bg-white/80 gap-4 p-6 rounded-lg shadow">
				{children}
			</div>
		</div>
	)
}
