"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/locale";
import { ScrollTrigger } from "@/lib/gsap";
import { LocaleProvider } from "./LocaleContext";
import Nav from "./Nav";
import Hero from "./Hero";
import Showcase from "./Showcase";
import Marquee from "./Marquee";
import Work from "./Work";
import Stats from "./Stats";
import About from "./About";
import Journey from "./Journey";
import Contact from "./Contact";

export default function PortfolioView({ locale }: { locale: Locale }) {
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [locale]);

  return (
    <LocaleProvider locale={locale}>
      <Nav />
      <Hero />
      <Showcase />
      <Marquee />
      <Work />
      <Stats />
      <About />
      <Journey />
      <Contact />
    </LocaleProvider>
  );
}
