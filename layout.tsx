import './globals.css'

export const metadata = {
  title: 'CypCars - Premium Car Sales',
  description: 'Your trusted partner for premium car sales and rentals',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}