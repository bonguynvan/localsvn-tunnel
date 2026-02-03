import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import './globals.css'

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-mono',
})

export const metadata: Metadata = {
    title: 'LocalSVN Dashboard',
    description: 'Edge Network Control Plane',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${jetbrainsMono.variable}`}>
            <body className="bg-zinc-950 text-zinc-100 font-mono antialiased min-h-screen selection:bg-lime-400 selection:text-black">
                <main className="min-h-screen w-full">
                    {children}
                </main>
            </body>
        </html>
    )
}
