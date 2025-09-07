'use server'

import { createClient } from '@/utils/supabase/server'
import { parse } from 'valibot'
import { object, string } from 'valibot'

export const insertAction = async (formData: FormData) => {
	const MessageSchema = object({
		channel_id: string(),
		user_id: string(),
		message: string(),
	})

	const parsedData = parse(MessageSchema, {
		channel_id: formData.get('channel_id'),
		user_id: formData.get('user_id'),
		message: formData.get('message'),
	})

	const { channel_id, user_id, message } = parsedData
	const supabase = createClient()

	const result = supabase.from('messages').insert({
		channel_id,
		user_id,
		message,
	})

	return result
}
