import char from '@/public/Char.jpg'
import gabe from '@/public/Gabe.jpg'
import jake from '@/public/Jake.jpg'
import jess from '@/public/jess.jpg'
import tgth from '@/public/tgth.jpg'
import { ShineBorder } from '@a33/ui/shine-border'
import Image from 'next/image'
import React from 'react'

export default function AboutUs() {
	return (
		<div className="grid grid-cols-subgrid pb-16">
			<div className="flex flex-col items-center gap-8 mt-16">
				<div className="max-w-4xl text-center">
					<div className="text-5xl md:text-7xl font-bold mb-6">About Us</div>
					<div className="text-xl md:text-2xl">
						In today's society, students face immense stress from academic,
						social, familial, and extracurricular demands, adding to the
						challenging burden of grief itself. We've discovered that support
						from similarly aged peers significantly aids the grieving process.
						While we cannot eliminate grief, we can create opportunities to
						lighten its burden on students by fostering a supportive
						community.
					</div>
				</div>
				<div className="w-1/3">
					<ShineBorder className="w-full" color="#794c54">
						<Image
							src={tgth}
							alt="Together"
							width={800}
							height={600}
							className="rounded-lg w-full aspect-square object-cover"
						/>
					</ShineBorder>
				</div>
			</div>

			<div className="mt-32 space-y-12">
				<div className="text-5xl font-bold text-center">Co-Founders</div>
				<div className="grid grid-cols-2 gap-12">
					<div className="flex gap-8">
						<Image
							src={char}
							alt="Charlotte Thies"
							width={500}
							height={800}
							className="h-96 object-cover rounded-lg shadow-lg"
						/>
						<div className="flex flex-col justify-center">
							<div className="text-3xl font-semibold">Charlotte Thies</div>
							<div className="text-lg">
								My name is Charlotte Thies, and I lost my father when I was 16 years old.
								Through experiencing an overwhelming amount of support, I realized how speaking
								to peers my age helped me but also helped them. After witnessing all of the positive
								effects from the initial group we established within our school community, Jake and I
								decided to spread this community beyond our school for others to share as well.
							</div>
						</div>
					</div>

					<div className="flex gap-8">
						<Image
							src={jake}
							alt="Jake Weidenfeld"
							width={500}
							height={800}
							className="h-96 object-cover rounded-lg shadow-lg"
						/>
						<div className="flex flex-col justify-center">
							<div className="text-3xl font-semibold">Jake Weidenfeld</div>
							<div className="text-lg">
								When I was 12 years old, I lost my father. I felt like no other
								students were going through what I was going through, and adult
								"help" was simply not helping. As I started opening up to my
								brother and peers, I felt a weight lifted from my shoulders, which
								sparked my desire to spread this feeling to other grieving
								students.
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="mt-32 space-y-12">
				<div className="text-5xl font-bold text-center">Our Team</div>
				<div className="grid grid-cols-2 gap-12">
					<div className="flex gap-6">
						<Image
							src={jess}
							alt="Jessica Horvitz"
							width={500}
							height={800}
							className="w-32 h-32 object-cover rounded-lg shadow-lg"
						/>
						<div className="flex flex-col justify-center">
							<div className="text-2xl font-semibold">Jessica Horvitz</div>
							<div className="text-base">
								An artist and designer devoted to use her creativity to help GREIF
								Lift reach its full potential and connect with as many people as
								possible going through the loss of a loved one.
							</div>
						</div>
					</div>

					<div className="flex gap-6">
						<Image
							src={gabe}
							alt="Gabriel Duarte"
							width={500}
							height={800}
							className="w-32 h-32 object-cover rounded-lg shadow-lg"
						/>
						<div className="flex flex-col justify-center">
							<div className="text-2xl font-semibold">Gabriel Duarte</div>
							<div className="text-base">
								A web developer and designer devoted to use his skills to help
								GREIF Lift reach its full potential and connect with as many
								people as possible.
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
