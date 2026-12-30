import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const viewport: Viewport = {
  themeColor: '#e5511e',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.mecanicaeuro.com.br'),
  title: 'Mecânica Euro | Oficina Mecânica em São José dos Pinhais (PR)',
  description:
    'Oficina mecânica no Bom Jesus, São José dos Pinhais. Especialistas em nacionais e importados: diagnóstico computadorizado, revisão geral, freios, suspensão e troca de óleo.',
  alternates: {
    canonical: 'https://www.mecanicaeuro.com.br',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://www.mecanicaeuro.com.br',
    siteName: 'Mecânica Euro',
    title: 'Mecânica Euro | Oficina Mecânica em São José dos Pinhais (PR)',
    description:
      'Oficina mecânica especializada em veículos nacionais e importados em São José dos Pinhais, PR.',
  },
  icons: {
    icon: [
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon-96x96.png',
    apple: [{ url: '/icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
