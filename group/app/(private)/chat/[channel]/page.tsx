import { createClient } from '@/utils/supabase/server'
import { Button } from '@a33/ui/button'
import { Input } from '@a33/ui/input'
import { ClientChannel } from './client'
import { insertAction } from './insert-action'

export default async function ChannelChat({
	params: { channel },
}: { params: { channel?: string } }) {
	const supabase = createClient()

	const {
		data: { user },
	} = await supabase.auth.getUser()

	if (!user) {
		return redirect('/signin')
	}

	const channelResult = await supabase
		.from('channels')
		.select('*')
		.eq('id', channel)
		.single()

	const users = await supabase.from('users').select('*')

	const result = await supabase
		.from('messages')
		.select('*, users(username)')
		.eq('channel_id', channel)

	return (
		<>
			<h2 className="text-lg font-medium text-gray-900 capitalize">
				{channelResult.data.slug}
			</h2>
			<div className="overflow-y-scroll">
				<ClientChannel
					channel={channelResult.data}
					messages={result.data}
					users={users.data}
				/>
			</div>
			<form action={insertAction}>
				<Input type="hidden" name="channel_id" value={channel} />
				<Input type="hidden" name="user_id" value={user.id} />
				<div className="flex gap-4">
					<Input
						name="message"
						id="message"
						placeholder={'message'}
						className="flex-grow"
					/>
					<Button className="h-9">submit</Button>
				</div>
			</form>
		</>
	)
}
