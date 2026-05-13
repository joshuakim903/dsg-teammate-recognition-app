import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Anton } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" })

export const metadata: Metadata = {
  title: "DICK'S Kudos — Teammate Recognition",
  description: "Recognize your teammates for great work",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${anton.variable} h-full`}>
      <body className="min-h-screen bg-[#f5f5f5] text-[#111] antialiased">
        {children}
      </body>
    </html>
  )
}
