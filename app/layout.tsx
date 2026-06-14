import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import ClientLayout from "./ClientLayout"

export const metadata: Metadata = {
  title: "Khenda Adventures | Eco-Tourism Rafting in Bhutan",
  description:
    "Experience the wild rivers of Bhutan with Khenda Adventures, offering eco-friendly rafting expeditions in Panbang, Bhutan.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0, viewport-fit=cover",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <ClientLayout>{children}</ClientLayout>
}
