import "./globals.css"
import Link from "next/link"
import { RootLayoutProps } from "./types/types"
import { Montserrat_Alternates, Albert_Sans } from "next/font/google"
import Navbar from "./components/Navbar"

const Montserrat = Montserrat_Alternates({
  subsets: ['latin'],
  display: "swap",
  weight: ['600', '200', '400', '700'],
  variable: "--font-montserrat-alternates"
})

const albertsans = Albert_Sans({
  subsets: ["latin"],
  display: "swap",
})


export default function RootLayout({children}: RootLayoutProps ) {
  return (
    <html lang="en">
      <body className={`px-30 ${albertsans.className} ${Montserrat.variable}`}>
        {/*  Headers  */}
       <Navbar />
        {children}
      </body>
    </html>
  );
}
