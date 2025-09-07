'use client'

import { createClient } from '@/utils/supabase/client'
import { Avatar, AvatarFallback } from '@a33/ui/avatar'
import { useEffect, useState } from 'react'

export function ClientChannel({
	channel,
	messages,
	users,
}: { channel: any; messages: any; users: any }) {
	const supabase = createClient()
	const [clientMessages, setClientMessages] = useState(messages)
	const result = {
		data: [],
	}

	const handleNewMessage = () => {}

	useEffect(() => {
		const messageListener = supabase
			.channel('public:messages')
			.on(
				'postgres_changes',
				{ event: 'INSERT', schema: 'public', table: 'messages' },
				(payload) => {
					console.log('insert', payload.new, Number(channel.id))
					if (payload.new.channel_id === Number(channel)) console.log('inside')
					setClientMessages(clientMessages.concat(payload.new))
				},
			)
			.on(
				'postgres_changes',
				{ event: 'DELETE', schema: 'public', table: 'messages' },
				(payload) => {
					console.log('delete', payload, Number(channel))
					if (payload.channel_id === Number(channel))
						setMessages(
							messages.filter((message) => message.id !== deletedMessage.id),
						)
				},
			)
			.subscribe()

		return () => {
			supabase.removeChannel(supabase.channel(messageListener))
		}
	})

	return (
		<>
			<div className="flex flex-col gap-4">
				{/* <pre>{JSON.stringify(clientMessages, null, 2)}</pre> */}
				{clientMessages?.map((message) => {
					const user = users.find((user) => user.id === message.user_id)

					return (
						<div
							key={message.id}
							className="flex flex-row gap-2 items-start justify-start"
						>
							<Avatar className="row-span-2 h-12 w-12">
								<AvatarFallback>{user.username[0]}</AvatarFallback>
							</Avatar>
							<div className="flex flex-col gap-2">
								<div className="text-xs text-gray-700 place-self-start">
									{user.username}
								</div>
								<div className="place-self-start">{message.message}</div>
							</div>
						</div>
					)
				})}
			</div>
		</>
	)
}
