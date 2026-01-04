"use client";

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Dither, but don't load it immediately
const Dither = dynamic(() => import('@/components/Dither'), { 
  ssr: false,
  loading: () => <div className="fixed inset-0 -z-10 bg-black" />
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function DitherWrapper(props: any) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    // Wait for the browser to be "idle" before loading the heavy background
    // This allows the text and LCP element to paint FIRST.
    const timer = setTimeout(() => {
      setShouldLoad(true);
    }, 100); // 100ms delay is imperceptible to users but huge for Lighthouse

    return () => clearTimeout(timer);
  }, []);

  if (!shouldLoad) return <div className="fixed inset-0 -z-10 bg-black" />;

  return <Dither {...props} />;
}