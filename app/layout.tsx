import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--ff-geist' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--ff-geist-mono' })

export const metadata: Metadata = {
  title: 'Varlo · Smart control for your air conditioner',
  description: 'Varlo learns your week and runs your split AC only when someone is home. A concept product.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
