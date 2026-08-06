import Link from "next/link";
import { AlertCircle, ChevronLeft } from "lucide-react";

export default function ResumePage() {
  // CONTROL SWITCH: Change this to 'false' to hide the resume
  const isResumeAvailable = false; 

return (
    <div className="min-h-screen bg-zinc-100/60 dark:bg-zinc-800/50 flex flex-col">

      {/* HEADER BAR */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 p-4 flex items-center relative top-0 z-10 h-16">
        
        {/* Back Button */}
        <Link href="/" className="flex items-center gap-2 text-sm font-medium text-black dark:text-red-500 hover:text-zinc-700 dark:hover:text-red-800 transition-colors z-20">
          <ChevronLeft size={16} />
          Back to Portfolio
        </Link>

        {/* Center: The Title (Absolutely Positioned) */}
        <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-bold text-black dark:text-red-500">
          Jana Del Rosario&apos;s Resume
        </h1>

      </div>

      <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
        
        {isResumeAvailable ? (
          /* PDF VIEWER with Toolbar Hidden */
          <iframe
            src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
            className="w-full h-[85vh] max-w-7xl bg-white dark:bg-zinc-900 rounded-md shadow-sm border border-zinc-200 dark:border-zinc-800"
            title="Resume"
          />
        ) : (

          /* "UNAVAILABLE" MESSAGE CARD */
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-gray-800 text-center max-w-md shadow-sm">
            <div className="w-12 h-12 bg-black/70 dark:bg-red-500/60 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold mb-2">Resume Unavailable</h1>
            <p className="text-zinc-500 dark:text-gray-400 text-sm leading-relaxed">
              My resume is currently unavailable due to updates and changes.
              Please check back later or contact me via email.
            </p>
            <div className="mt-6">
              <a href="mailto:delrosariojana9@gmail.com" className="text-sm font-medium text-blue-600 dark:text-blue-300 hover:underline">
                Contact me directly &rarr;
              </a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}