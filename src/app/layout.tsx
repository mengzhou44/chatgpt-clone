import '../styles/globals.css'

export const metadata = {
  title: 'ChatGPT Clone',
  description: 'Next.js + TypeScript + Tailwind scaffold',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <body>
        <div className='container py-8'>{children}</div>
      </body>
    </html>
  )
}
