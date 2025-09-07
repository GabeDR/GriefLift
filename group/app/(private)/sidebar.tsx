'use client'

import { Button } from '@a33/ui/button'
import { Sheet, SheetTrigger, SheetContent } from '@a33/ui/sheet'
import {
  LockClosedIcon,
  HomeIcon,
  PersonIcon,
  CardStackIcon,
  VideoIcon,
  ChatBubbleIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
} from '@radix-ui/react-icons'
import { useState } from 'react'
import { signOutAction } from '../actions'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const menuItems = [
    { icon: HomeIcon, label: 'Dashboard', href: '/dashboard' },
    { icon: ChatBubbleIcon, label: 'Chat', href: '/chat' },
    { icon: VideoIcon, label: 'Videos', href: '/videos' },
    { icon: CardStackIcon, label: 'Resources', href: '/resources' },
    //{ icon: PersonIcon, label: 'Profile', href: '/profile' },
  ]

  const handleNavigation = (href: string) => {
    setIsOpen(false)
    router.push(href)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button className="fixed left-0 top-1/2 -translate-y-1/2 w-8 h-32 rounded-r-full shadow-lg">
          {isOpen ? (
            <ArrowLeftIcon className="w-6 h-6" />
          ) : (
            <ArrowRightIcon className="w-6 h-6" />
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-4 h-screen text-dark-green">
        <h1 className="text-4xl font-bold mb-8 text-center">GRIEF Lift</h1>
        <nav>
          <ul className="space-y-4">
            {menuItems.map((item, index) => (
              <li key={index}>
                <Button
                  onClick={() => handleNavigation(item.href)}
                  className="flex items-center w-full rounded-lg p-2 transition-colors justify-start"
                >
                  <item.icon className="w-6 h-6 mr-3" />
                  <span className="text-lg">{item.label}</span>
                </Button>
              </li>
            ))}
            <li>
              <Button onClick={() => signOutAction()} className="w-full text-white">
                <LockClosedIcon className="mr-2" /> Sign Out
              </Button>
            </li>
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  )
}