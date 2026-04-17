import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'เอกพงษ์ ลีเกิล แอนด์ บิสซิเนส | สำนักงานกฎหมายและธุรกิจ',
  description:
    'บริษัท เอกพงษ์ ลีเกิล แอนด์ บิสซิเนส จำกัด ให้บริการด้านกฎหมายและธุรกิจอย่างครบวงจร โทร 068-870-1777',
  keywords: 'กฎหมาย, ทนายความ, จดทะเบียนบริษัท, ที่ปรึกษากฎหมาย, เอกพงษ์',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sarabun antialiased">{children}</body>
    </html>
  )
}
