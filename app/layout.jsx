import '../globals.css'

export const metadata = {
  title: 'High-End Eyesight | Premium Optical',
  description: 'Advanced Eye Care Technology at Your Service — Goa\'s Most Trusted Optical Partner Since 2009',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
