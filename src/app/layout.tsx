import "./globals.css";
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import DitherWrapper from "@/components/DitherWrapper";
import Maintenance from "@/components/Maintenance";
import { Analytics } from "@vercel/analytics/next"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jana Del Rosario | Portfolio",
  description: "Full-Stack Developer & Computer Science Student",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The Switch
  const isMaintenanceMode = process.env.MAINTENANCE_MODE === "true";

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${jetbrainsMono.className} antialiased relative`}>
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.remove('dark')}}catch(e){}`}
        </Script>

        <div className="fixed inset-0 -z-10 w-full h-full">
          <DitherWrapper
            disableAnimation={false}
            enableMouseInteraction={true}
            mouseRadius={0.7}
            colorNum={5}
            pixelSize={2}
            waveAmplitude={0.4}
            waveFrequency={3}
            waveSpeed={0.03}
          />
        </div>

        {/* CONDITIONAL CONTENT */}
        {isMaintenanceMode ? (
          // IF TRUE: Show Maintenance
          <Maintenance />
        ) : (
          // IF FALSE: Show Portfolio
          <>
            <Navbar />
            {children}
            <Analytics />
            <Footer />
          </>
        )}
        
      </body>
    </html>
  );
}