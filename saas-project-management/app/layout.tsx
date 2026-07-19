import React from 'react'
import '@/tailwind.css'

export const metadata = {
  title: 'Aura Project Management Suite',
  description: 'Robust modern collaboration ecosystem',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full bg-slate-50">
      <body className="h-full text-slate-900 antialiased font-sans flex flex-col">
        {children}
      </body>
    </html>
  )
}
