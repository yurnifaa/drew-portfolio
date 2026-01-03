import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Dither from "@/components/Dither";
import Footer from "@/components/Footer";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrains",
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
  return (
    <html lang="en" className="dark">
      <body className={`${jetbrainsMono.className} antialiased relative`}>

        {/* Background Animation */}
        <div className="fixed inset-0 -z-10 w-full h-full">
          <Dither
            waveColor={[0.5843137254901961, 0.17647058823529413, 0.17647058823529413]}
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

        {children}
        <Footer />
        
      </body>
    </html>
  );
}