import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Discord Bot Usage Tracker",
  description: "Track which Discord bots are actually being used. Identify unused bots costing money and get removal suggestions."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0f24d5d2-7a9a-48f9-8996-55ab09341855"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
