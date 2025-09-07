"use client"

import * as React from "react"
import { Calendar } from "@a33/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@a33/ui/card"

// Mock data for upcoming events
const upcomingEvents = [
    {
        date: new Date(2025, 3, 21),
        title: "WWDD",
        description: "Weekly support group for students"
    },
]

export default function CalendarPage() {
    const [date, setDate] = React.useState<Date | undefined>(new Date())

    return (
            <div className="grid grid-cols-6 gap-8 mt-64">
                <div/>
                <div className="col-span-2 place-content-center justify-self-center">
                    <div className="grid grid-cols-subgrid gap-10 w-96">
                        {upcomingEvents.map((event, index) => (
                            <div key={index} className="p-4 rounded-lg bg-white shadow-md">
                                <div className="font-bold text-xl">{event.title}</div>
                                <div className="text-gray-600">{event.date.toLocaleDateString()}</div>
                                <div className="mt-2">{event.description}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="col-span-2 place-content-center justify-self-center">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border max-w-64"
                    />
                </div>
                <div/>
            </div>
    )
} 