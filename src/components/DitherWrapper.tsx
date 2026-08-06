"use client";

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useIsDarkTheme } from '@/lib/theme';

// Dynamically import Dither, but don't load it immediately
const Dither = dynamic(() => import('@/components/Dither'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 -z-10 bg-white dark:bg-black" />
});

const DARK_COLORS = {
  baseColor: [0, 0, 0],
  waveColor: [0.584, 0.176, 0.176], // red
};

const LIGHT_COLORS = {
  baseColor: [1, 1, 1],
  waveColor: [0.64, 0.64, 0.66], // grey
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function DitherWrapper(props: any) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const isDark = useIsDarkTheme();

  useEffect(() => {
    // Wait for the browser to be "idle" before loading the heavy background
    // This allows the text and LCP element to paint FIRST.
    const timer = setTimeout(() => {
      setShouldLoad(true);
    }, 100); // 100ms delay is imperceptible to users but huge for Lighthouse

    return () => clearTimeout(timer);
  }, []);

  if (!shouldLoad) return <div className="fixed inset-0 -z-10 bg-white dark:bg-black" />;

  const themedColors = isDark ? DARK_COLORS : LIGHT_COLORS;

  return <Dither {...props} {...themedColors} />;
}
