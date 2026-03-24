import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400','500','600','700','800'], display: 'swap' })

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata = {
  title: 'FlowFix Plumbing',
  description: 'From leaky faucets to full pipe replacements, FlowFix has been serving homeowners and businesses for over 15 years. Licensed plumbers available 24/7.',
  icons: {
    icon: '/images/icon.png',
    apple: '/images/icon.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${jakarta.className} bg-white text-slate-900 antialiased`}>{children}</body>
    </html>
  )
}
