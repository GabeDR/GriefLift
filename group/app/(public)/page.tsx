"use client"

import { WordRotate } from '@a33/ui/word-rotate'
import Link from 'next/link'
import {
	ArrowRightIcon,
	BellIcon,
	CalendarIcon,
	FileTextIcon,
	GlobeIcon,
	InputIcon,
} from '@radix-ui/react-icons'
import { BentoGrid, BentoCard } from '@a33/ui/bento-grid'
import { Button } from '@a33/ui/button'
import TextReveal from "@a33/ui/text-reveal";
import { Calendar } from '@a33/ui/calendar';
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@a33/ui/card"
import { Input } from "@a33/ui/input"
import { Label } from "@a33/ui/label"

const features = [
	{
		Icon: FileTextIcon,
		name: 'Chat with People Live',
		description: 'Connect with peers and mentors in real-time conversations.',
		href: '/signup',
		cta: 'Start Chatting',
		background: (
			<img
				src="/images/chat-background.png"
				className="absolute -right-20 -top-20 opacity-60"
				alt="Chat Background"
			/>
		),
		className: 'lg:row-start-1 lg:row-end-2 lg:col-start-1 lg:col-end-2',
	},
	{
		Icon: InputIcon,
		name: 'Video Resources',
		description: 'Access a library of supportive video content.',
		href: '/signup',
		cta: 'Watch Now',
		background: (
			<img
				src="/images/video-background.png"
				className="absolute -right-20 -top-20 opacity-60"
				alt="Video Background"
			/>
		),
		className: 'lg:row-start-1 lg:row-end-2 lg:col-start-2 lg:col-end-3',
	},
	{
		Icon: CalendarIcon,
		name: 'Event Calendar',
		description: 'View and join upcoming community events.',
		href: '/calendar',
		cta: 'View Calendar',
		background: (
			<img
				src="/images/calendar-background.png"
				className="absolute -right-20 -top-20 opacity-60"
				alt="Calendar Background"
			/>
		),
		className: 'lg:row-start-2 lg:row-end-3 lg:col-start-1 lg:col-end-3',
	},
];

export default function PublicLayout({ children, }: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<div className='text-dark-green grid grid-cols-subgrid'>
			<div className='min-h-screen flex flex-col items-center justify-center'>
				<div className='text-9xl font-semibold'>
					<div className="flex items-center gap-2 justify-center mb-5">
						<div className='w-96'>
							<WordRotate words={['Grow', 'Learn', 'Think']} />
						</div>
						<div>Together</div>
					</div>
					<div className="flex justify-center">
						with GRIEF Lift
					</div>
				</div>
				<div className="mt-8">
					<div className="flex justify-center gap-4">
						<div className="font-bold text-3xl">
							Join us today!
						</div>
						<Link href="/signup">
							<Button>
								<div className='text-2xl'>Sign Up</div> <ArrowRightIcon className="w-5 h-5 ml-2" />
							</Button>
						</Link>
					</div>
				</div>
			</div>

			<div className="min-h-screen flex flex-col items-center justify-center px-4">
				<TextReveal
					className="text-center"
					text="GRIEF Lift is an organization dedicated to connecting grieving students ages 4-18, providing a supportive community where they can find comfort, understanding, lifelong friendships, and mentors, ensuring that no child grieves alone."
				/>
			</div>

			<div className="min-h-screen flex items-center justify-center px-4 ">
				<div className="flex flex-col gap-12 max-w-5xl ">
					<Card className="w-full p-8 bg-lime-50/50 text-dark-green">
						<CardHeader>
							<CardTitle className="text-6xl font-bold text-center">What?</CardTitle>
						</CardHeader>
						<CardContent>
							<p className="text-2xl font-semibold">
								GRIEF Lift is committed to fostering a supportive community
								for students who have lost a loved one between the ages of 4-18,
								ensuring no child grieves alone. GRIEF Lift aims to assist mourning
								students by providing mentorship and friendship. Our team believes
								that no child should grieve alone, and we are committed to ensuring
								they receive the care and connection they need during difficult times
								and beyond.
							</p>
						</CardContent>
					</Card>

					<Card className="w-full p-8 bg-lime-50/50 text-dark-green">
						<CardHeader>
							<CardTitle className="text-6xl font-bold text-center">How?</CardTitle>
						</CardHeader>
						<CardContent>
							<p className="text-2xl font-semibold">
								By connecting with various schools, we create smaller GRIEF Lift
								communities within those schools, thus expanding our community. Building
								a community allows grieving students all over South Florida to connect.
								This expansion will lead to us addressing a larger, serviceable
								addressable market, Florida, and, thus, our total addressable market,
								grieving students across the United States of America.
							</p>
						</CardContent>
					</Card>
				</div>
			</div>

			<div className='min-h-screen flex flex-col items-center justify-center px-4'>
				<div className='text-4xl font-semibold py-20'>Key Features</div>
				<BentoGrid className="lg:grid-rows-2 lg:grid-cols-2 gap-8 max-w-6xl">
					{features.map((feature) => (
						<BentoCard
							key={feature.name}
							className={`relative p-8 rounded-xl shadow-lg hover:shadow-lg transition-all duration-300 bg-lime-50 min-h-[400px] ${feature.className}`}
							name={feature.name}
							background={feature.background}
							Icon={feature.Icon}
							description={feature.description}
							href={feature.href}
							cta={feature.cta}
						>
							<div className="flex items-center mb-8">
								<feature.Icon className="w-10 h-10" />
								<h3 className="ml-4">{feature.name}</h3>
							</div>
							<p className="mb-12">{feature.description}</p>
							<Link href={feature.href} className="inline-flex items-center">
								{feature.cta} <ArrowRightIcon className="w-6 h-6 ml-2" />
							</Link>
							{feature.background}
						</BentoCard>
					))}
				</BentoGrid>
			</div>
		</div>

	)
}
