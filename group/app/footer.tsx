import Link from 'next/link'

export function Footer() {
    return (
        <footer>
            <div className="mx-auto">
                <div className="flex gap-20 items-center justify-center">
                    <div className="text-center text-gray-600">
                        <p>&copy; 2025 Grief Lift. All rights reserved.</p>
                        <div className="mt-2 flex justify-center gap-4 text-sm">
                            <Link href="/terms" className="hover:text-gray-800 transition-colors">Terms of Service</Link>
                            <Link href="/privacy" className="hover:text-gray-800 transition-colors">Privacy Policy</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
