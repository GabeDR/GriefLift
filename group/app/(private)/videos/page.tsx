import { signOutAction } from '@/app/actions'
import { createClient } from '@/utils/supabase/server'
import { YouTubeEmbed } from '@next/third-parties/google'
import { redirect } from 'next/navigation'
import { SignOutButton } from './client'

export default async function Videos() {
	const supabase = createClient()

	const {
		data: { user },
	} = await supabase.auth.getUser()

	if (!user) {
		return redirect('/signin')
	}
	return (
		<div className="flex flex-col items-center">
			<header className="shadow-md p-4 w-full text-center">
				<h1 className="text-5xl font-bold text-dark-green">Grief Lift Video Library</h1>
			</header>
			<main className="flex-grow p-8 w-full max-w-3xl">
				<div className="bg-white rounded-lg shadow-lg overflow-hidden">
					<div className="flex justify-center">
						<YouTubeEmbed
							videoid="Rn7x5KHn6h4"
							height={400}
							width={800}
							params="controls=1"
						/>
					</div>
					<div className="p-4 text-center">
						<h2 className="text-2xl font-semibold text-gray-800 mb-2">Featured Video: Understanding Grief</h2>
						<p className="text-gray-600">Learn about the stages of grief and how to navigate through them in this informative video.</p>
					</div>
				</div>
			</main>

			<section className="w-full max-w-7xl p-8">
				<h2 className="text-3xl font-bold text-dark-green mb-8">More Videos</h2>
				<div className="grid grid-cols-1 gap-8">
					{[
						{
							id: 'or6ICjzBf_g',
							title: 'Video 1',
							description: 'Testing'
						}
					].map((video) => (
						<div key={video.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
							<div className="flex justify-center">
								<YouTubeEmbed
									videoid={video.id}
									height={400}
									width={800}
									params="controls=1"
								/>
							</div>
							<div className="p-4 text-center">
								<h2 className="text-2xl font-semibold text-gray-800 mb-2">{video.title}</h2>
								<p className="text-gray-600">{video.description}</p>
							</div>
						</div>
					))}
				</div>
			</section>
		</div>
	)
}
