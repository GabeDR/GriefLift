import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function Chat() {
	const supabase = createClient()

	const {
		data: { user },
	} = await supabase.auth.getUser()

	if (!user) {
		return redirect('/signin')
	}
	const { data } = await supabase.from('channels').select('*')

	redirect(`/chat/${data[0].id}`)
}
