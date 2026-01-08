import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import DitherWrapper from "@/components/DitherWrapper";
import Maintenance from "@/components/Maintenance"; // Import the new component
import "./globals.css";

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
  // 1. THE SWITCH: Check Vercel Environment Variable
  // We compare the string because env vars are always strings
  const isMaintenanceMode = process.env.MAINTENANCE_MODE === "true";

  return (
    <html lang="en" className="dark">
      <body className={`${jetbrainsMono.className} antialiased relative`}>
        
        {/* 2. CONDITIONAL RENDERING */}
        {isMaintenanceMode ? (
          // IF TRUE: Show ONLY Maintenance. 
          // The 'children' (your portfolio) are never rendered to the DOM.
          <Maintenance />
        ) : (
          // IF FALSE: Show the Portfolio normally
          <>
            <div className="fixed inset-0 -z-10 w-full h-full">
              <DitherWrapper
                waveColor={[0.584, 0.176, 0.176]}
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
          </>
        )}
        
      </body>
    </html>
  );
}