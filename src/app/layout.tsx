import type { Metadata } from 'next'
import { Cormorant_Garamond, Noto_Serif_JP, Inter, Noto_Sans_JP } from 'next/font/google'
import './globals.css'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})

const notoSerifJP = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-serif',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
})

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-noto-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'THE WAN STANDARD | 愛犬のための、新しい基準。',
  description: '日本の工芸・陶器の美意識を体現したプレミアム犬用食器ブランド。食品衛生法基準に適合した、職人の手による一椀をあなたの愛犬へ。',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ja"
      className={`${cormorantGaramond.variable} ${notoSerifJP.variable} ${inter.variable} ${notoSansJP.variable}`}
    >
      <body className="bg-p1 text-p2 antialiased">{children}</body>
    </html>
  )
}
