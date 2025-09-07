import Link from "next/link";

export function Header() {
    return (
        <div className="flex items-center justify-center h-full gap-6 text-black font-semibold text-lg">
            <Link href="/" className="hover:text-gray-500">Home</Link>
            <Link href="/about" className="hover:text-gray-500">About</Link>
            <form action="/api/checkout_sessions" method="POST" className="m-0">
                <button type="submit" className="hover:text-gray-500">Donate</button>
            </form>
            <Link href="/contact" className="hover:text-gray-500">Contact</Link>
            <Link href="/calendar" className="hover:text-gray-500">Calendar</Link>
            <Link href="/signup" className="hover:text-gray-500">Join</Link>
        </div>
    )
}