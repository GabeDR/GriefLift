import React from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@a33/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@a33/ui/avatar';
import { MessageCircle, Video, BookOpen, Calendar, Users, Heart } from 'lucide-react';
import { Button } from '@a33/ui/button';
import Link from 'next/link';
//dummy

export default function Dashboard() {
  return (
    <div className='mx-10 my-10'>
      <div className="pl-10 flex items-center gap-20">
        <div>
          <Avatar className="w-80 h-80">
            <AvatarImage src="/api/placeholder/320/320" />
            <AvatarFallback className='text-4xl text-gray-400'>JW</AvatarFallback>
          </Avatar>
        </div>
        <div className="space-y-4">
          <h1 className="text-7xl text-dark-green font-semibold">
            Welcome to GRIEF Lift
          </h1>
          <p className="text-xl text-gray-600 max-w-md">
            Your safe space for healing and connection. We're here to support you
            through your journey of processing the loss of a parent.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10 mt-10">
        <Card className="p-6 flex flex-col h-full">
          <CardHeader className="text-2xl font-semibold flex items-center gap-2">
            <MessageCircle className="text-dark-green" />
            Support Chats
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="space-y-3">
              <p className="text-gray-600">Connect with others who understand:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>General</li>
                <li>One-on-One</li>
                <li>Other</li>
              </ul>
            </div>
          </CardContent>
          <CardFooter className="mt-auto">
            <Link href="/chat" className="w-full">
              <Button className="w-full" variant="default">
                Join Chat
              </Button>
            </Link>
          </CardFooter>
        </Card>

        <Card className="p-6 flex flex-col h-full">
          <CardHeader className="text-2xl font-semibold flex items-center gap-2">
            <Video className="text-dark-green" />
            Helpful Videos
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="space-y-3">
              <p>Latest Videos:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>First Video</li>
                <li>Welcome to GRIEF Lift</li>
              </ul>
            </div>
          </CardContent>
          <CardFooter className="mt-auto">
            <Link href="/videos" className="w-full">
              <Button className="w-full" variant="default">
                Watch Videos
              </Button>
            </Link>
          </CardFooter>
        </Card>

        <Card className="p-6 flex flex-col h-full">
          <CardHeader className="text-2xl font-semibold flex items-center gap-2">
            <BookOpen className="text-dark-green" />
            Resources Library
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="space-y-3">
              <p>Helpful materials:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Experience Camps</li>
                <li>Suicide and Crisis Lifeline</li>
                <li>Teen Lifeline</li>
              </ul>
            </div>
          </CardContent>
          <CardFooter className="mt-auto">
            <Link href="/resources" className="w-full">
              <Button className="w-full" variant="default">
                View Resources
              </Button>
            </Link>
          </CardFooter>
        </Card>

        <Card className="p-6 flex flex-col h-full">
          <CardHeader className="text-2xl font-semibold flex items-center gap-2">
            <Calendar className="text-dark-green" />
            Upcoming Events
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users size={18} />
                <p>WWDD - April 21st</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="mt-auto">
            <Link href="/calendar" className="w-full">
              <Button className="w-full" variant="default">
                View Calendar
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}