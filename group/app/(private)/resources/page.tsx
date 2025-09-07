import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@a33/ui/card'
import { PhoneIcon, ExternalLinkIcon } from 'lucide-react'

export default async function Resources() {
	const supabase = createClient()

	const {
		data: { user },
	} = await supabase.auth.getUser()

	if (!user) {
		return redirect('/signin')
	}

	const resources = [
		{ 
			name: 'Suicide and Crisis Lifeline', 
			contact: 'Call 988',
			description: 'Available 24/7 for anyone experiencing mental health-related distress.',
			type: 'phone'
		},
		{ 
			name: 'Teen Lifeline', 
			contact: 'Call/Text 602-248-8336',
			description: 'Peer counseling helpline providing a safe, confidential space for teens to talk.',
			type: 'phone'
		},
		{ 
			name: 'NAMI', 
			contact: 'Call 1-800-950-6264 or Text "helpline" to 62640',
			description: 'National Alliance on Mental Illness - Support, education, and advocacy for mental health.',
			type: 'phone'
		},
		{ 
			name: 'Experience Camps', 
			contact: 'experiencecamps.org/about-us',
			description: 'Free, one-week camps for grieving children, creating a community of hope and support.',
			type: 'link'
		},
	]

	return (
		<div className="container mx-auto px-6 py-12">
			<div className="max-w-7xl mx-auto">
				<header className="mb-20">
					<h1 className="text-6xl font-bold mb-8 text-dark-green text-center">Support Resources</h1>
					<p className="text-2xl text-gray-600 max-w-4xl mx-auto text-center">
						We've compiled a list of trusted resources available 24/7 to support you 
						through difficult times. Remember, reaching out for help is a sign of strength.
					</p>
				</header>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
					{resources.map((resource, index) => (
						<Card 
							key={index} 
							className="shadow-xl hover:shadow-2xl transition-shadow duration-300 border-2 border-gray-100"
						>
							<CardHeader className="space-y-4 p-8">
								<CardTitle className="text-4xl font-bold text-dark-green flex items-center gap-4">
									{resource.type === 'phone' ? (
										<PhoneIcon className="w-10 h-10" />
									) : (
										<ExternalLinkIcon className="w-10 h-10" />
									)}
									{resource.name}
								</CardTitle>
								<p className="text-xl text-gray-600">{resource.description}</p>
							</CardHeader>
							<CardContent>
								<div className="bg-gray-50 p-8 rounded-lg">
									{resource.type === 'link' ? (
										<a 
											href={`https://${resource.contact}`} 
											target="_blank" 
											rel="noopener noreferrer"
											className="text-2xl text-blue-600 hover:text-blue-800 flex items-center gap-3"
										>
											Visit Website
											<ExternalLinkIcon className="w-6 h-6" />
										</a>
									) : (
										<p className="text-2xl font-medium text-dark-green">
											{resource.contact}
										</p>
									)}
								</div>
							</CardContent>
						</Card>
					))}
				</div>

				<footer className="mt-20 text-center">
					<p className="text-xl text-gray-600">
						Need immediate assistance? Don't hesitate to reach out to any of these resources. 
						They are here to help 24/7.
					</p>
				</footer>
			</div>
		</div>
	)
}
