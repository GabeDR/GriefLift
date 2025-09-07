import { MainGrid } from '@a33/ui/main-grid'
import { Sidebar } from './sidebar'

export default function PrivateLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<div className="min-h-screen flex">
			<Sidebar />
			<main className="flex-1">
				<MainGrid>{children}</MainGrid>
			</main>
		</div>
	)
}
