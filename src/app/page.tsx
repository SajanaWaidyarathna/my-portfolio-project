"use client";

import IntroOverlay from "@/components/intro/IntroOverlay";
import Hero from "@/components/hero/Hero";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Footer from "@/components/footer/Footer";
import { useEffect, useState } from "react";

export default function Home() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <IntroOverlay />
      
      <main className="relative z-10">
        <Hero />
        {isReady && (
          <>
            <Skills />
            <Projects />
            <Footer />
          </>
        )}
      </main>
    </>
  );
}