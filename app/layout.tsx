import './globals.css'
import { ThemeProvider } from './theme'

export const metadata = {
  title: '尹平 | MEMS Research',
  description: '尹平 - PhD in MEMS, 北京理工大学集成电路与电子学院 / 重庆微电子研究院',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head />
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
