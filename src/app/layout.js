"use client";

import './globals.css';
import Navbar from './components/Navbar';
import MouseFollowGlow from './components/MouseFollowGlow';
import Lenis from 'lenis';
import { useEffect } from 'react';

export default function RootLayout({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <html lang="en">
      <body>
        <MouseFollowGlow />
        <div className="relative min-h-screen">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
