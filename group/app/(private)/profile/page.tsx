import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function Profile() {
	const supabase = createClient()

	const {
		data: { user },
	} = await supabase.auth.getUser()

	if (!user) {
		return redirect('/signin')
	}
	return (
		<div className="flex items-center justify-center bg-slate-500 w-full h-96 text-blue-950 text-4xl">
			profile
		</div>
	)
}
