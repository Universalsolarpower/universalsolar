import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MotionEnhancer from "./components/MotionEnhancer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Universal Solar Power Solutions | Solar EPC, O&M & Asset Management",
  description: "Established in 2020, Universal Solar Power Solutions delivers solar project implementation, EPC, installation and commissioning, operation and maintenance, consulting and solar asset management in Chennai.",
  keywords: "Universal Solar Power Solutions, solar energy Chennai, solar EPC, rooftop solar installation, industrial rooftop solar, residential solar, solar operation and maintenance, solar asset management",
  authors: [{ name: "Universal Solar Power Solutions", url: "https://universalsolar-omega.vercel.app/" }],
  openGraph: {
    title: "Universal Solar Power Solutions | Clean Energy, Confident Future",
    description: "Solar project implementation and lifecycle services for residential and industrial requirements.",
    url: "https://universalsolar-omega.vercel.app/",
    siteName: "Universal Solar Power Solutions",
    images: [{ url: "/solar-hero-premium.webp", width: 1200, height: 630, alt: "Universal Solar Power Solutions rooftop solar image" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Universal Solar Power Solutions",
    description: "Solar project implementation, EPC, O&M and solar asset management.",
    images: ["/solar-hero-premium.webp"],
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
        <meta name="theme-color" content="#09283d" />
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" integrity="sha512-dU3fw3Zh6eB7hRk71BQvIccMrgUzDn/69HGDqyycAal3fI+Wv3PG/VAMCPfV37CCHvHsmPIjK47CdMRpyvlflQ==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1684551803446930');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1684551803446930&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <Navbar />
        {children}
        <Footer />
        <MotionEnhancer />
      </body>
    </html>
  );
}
