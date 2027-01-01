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
    // Load the background once the browser is idle, so text and images come first
    const load = () => setShouldLoad(true);

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(load, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }

    // Safari has no requestIdleCallback
    const timer = setTimeout(load, 200);
    return () => clearTimeout(timer);
  }, []);

  if (!shouldLoad) return <div className="fixed inset-0 -z-10 bg-white dark:bg-black" />;

  const themedColors = isDark ? DARK_COLORS : LIGHT_COLORS;

  return <Dither {...props} {...themedColors} />;
}
