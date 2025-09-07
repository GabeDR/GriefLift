'use client'

import { Button } from '@a33/ui/button'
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



export default function Contact() {
    return (
        <div className="h-[calc(100vh-15rem)] grid grid-rows-8">
            <div className="text-6xl row-span-2 place-content-center justify-self-center">Contact Us</div>
            <div className='grid grid-cols-2 px-48 gap-40'>
                <div className='grid grid-cols-subgrid place-content-around'>
                    <div>
                        <div className="text-2xl font-semibold">Get in Touch</div>
                        <div className="text-lg">
                            We're here to help and answer any questions you might have.
                            We look forward to hearing from you.
                        </div>
                    </div>

                    <div>
                        <div className="text-xl font-semibold">Email</div>
                        <div className="text-lg">cthies@grieflift.org and jweidenfeld@grieflift.org</div>
                    </div>

                    <div>
                        <div className="text-xl font-semibold mb-2">Phone</div>
                        <div className="text-lg">(954) 406-8838/(561) 325-9469</div>
                    </div>
                </div>

                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Get In Touch</CardTitle>
                            <CardDescription>Fill out the form below and well get back to you as soon as possible.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form>
                                <div className="grid w-full items-center gap-4">
                                    <div className="flex flex-col space-y-1.5">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input id="name" placeholder="Your Name" />
                                    </div>
                                    <div className="flex flex-col space-y-1.5">
                                        <Label htmlFor="framework">Email</Label>
                                        <Input id="email" placeholder="Your Email" />
                                    </div>
                                    <div className="flex flex-col space-y-1.5">
                                        <Label htmlFor="framework">Message</Label>
                                        <Input id="mess" placeholder="Enter your Message" />
                                    </div>
                                </div>
                            </form>
                        </CardContent>
                        <CardFooter className="flex justify-end">
                            <Button>Send</Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    )
}