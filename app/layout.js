import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Universal Solar Power Solutions | Solar Energy & EPC Services",
  description: "Universal Solar Power Solutions delivers residential, commercial and industrial solar installations, EPC, operation and maintenance, and renewable energy consulting in Chennai.",
  keywords: "Universal Solar Power Solutions, solar energy Chennai, rooftop solar, solar EPC, solar installation, solar maintenance, renewable energy, commercial solar, industrial solar",
  authors: [{ name: "Universal Solar Power Solutions", url: "https://universalsolar-omega.vercel.app/" }],
  openGraph: {
    title: "Universal Solar Power Solutions | Powering a Brighter Future",
    description: "Reliable solar solutions for homes, businesses and industries.",
    url: "https://universalsolar-omega.vercel.app/",
    siteName: "Universal Solar Power Solutions",
    images: [{ url: "/solar-banner.jpg", width: 1200, height: 630, alt: "Solar panels powering a cleaner future" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Universal Solar Power Solutions",
    description: "Reliable solar solutions for homes, businesses and industries.",
    images: ["/solar-banner.jpg"],
  },
  metadataBase: new URL("https://universalsolar-omega.vercel.app/"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#0a2639" />
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" integrity="sha512-dU3fw3Zh6eB7hRk71BQvIccMrgUzDn/69HGDqyycAal3fI+Wv3PG/VAMCPfV37CCHvHsmPIjK47CdMRpyvlflQ==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
