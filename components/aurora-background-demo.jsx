"use client";

import { motion } from "framer-motion";
import React, { useSyncExternalStore } from "react";
import Image from "next/image";
import { BorderBeam } from "border-beam";
import CoverDemo from "./cover-demo";
import MagneticButtonDemo from "./magnetic-button-demo";

// Brand logo tiles inline in the hero subtitle: the official brand marks in
// their real colors on a light rounded tile, sized in em so they scale with
// the text. YouTube and Meta paths are from Simple Icons (CC0). The brand name
// stays as real text next to it (the tile is decorative) and nowrap keeps the
// pair together.
const brandTile =
  "bg-gradient-to-b from-white to-zinc-100 ring-1 ring-inset ring-zinc-900/10 shadow-[0_1px_2px_rgb(0_0_0/0.08)]";

const brandLogos = {
  google: (
    <svg viewBox="0 0 48 48" className="size-[66%]">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" className="size-[76%]">
      <path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  meta: (
    <svg viewBox="0 0 24 24" className="size-[76%]">
      <defs>
        <linearGradient id="hero-meta-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0082FB" />
          <stop offset="1" stopColor="#0064E1" />
        </linearGradient>
      </defs>
      <path fill="url(#hero-meta-logo)" d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z" />
    </svg>
  ),
};

function Brand({ id, children }) {
  return (
    <span className="whitespace-nowrap">
      <span
        aria-hidden="true"
        className={`mx-[0.15em] inline-flex size-[1.45em] -translate-y-[0.08em] items-center justify-center rounded-[0.34em] align-middle ${brandTile}`}
      >
        {brandLogos[id]}
      </span>
      {children}
    </span>
  );
}

// The keyword badge sits inside the <h1>. BorderBeam injects a <style> tag
// into its wrapper, so it is added only after hydration: the server HTML
// keeps a clean <h1> for crawlers that don't run JavaScript.
const noopSubscribe = () => () => {};

function HeroBadge() {
  const beam = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const badge = (
    <span className="inline-flex items-center px-3.5 py-2 rounded-[10px] bg-white/60 backdrop-blur-md text-[13px] sm:text-sm font-medium tracking-normal text-zinc-800">
      Digital marketing, web design &amp; printing agency in Ludhiana
    </span>
  );

  if (!beam) return badge;
  return (
    <BorderBeam size="md" colorVariant="colorful" theme="light" strength={0.7} className="inline-block! align-top">
      {badge}
    </BorderBeam>
  );
}

export default function AuroraBackgroundDemo() {
  return (
    <div className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden pt-28 pb-24 sm:pt-36 sm:pb-32">
      {/* ── BACKGROUND CLOUD IMAGE LAYER (decorative) ── */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none" aria-hidden="true">
        <Image
          src="/images/thumbnail-4.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:object-[75%_35%]"
        />

        {/* Bottom smooth multi-stop melt into page base (#fafaf9) */}
        <div className="absolute inset-x-0 bottom-0 h-44 sm:h-64 bg-gradient-to-t from-[#fafaf9] via-[#fafaf9]/85 via-35% to-transparent" />
      </div>

      {/* ── HERO CONTENT ── */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col"
        >
          {/* Main Headline: one <h1> for the whole statement, led by the keyword line */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 lg:gap-16">
            <h1 className="space-y-1 flex-1">
              <span className="block pb-4 sm:pb-5">
                <HeroBadge />
              </span>
              {['Your Ideas.', 'Our Craft.', <CoverDemo key="cover" />].map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.25 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block font-bold leading-[0.95] tracking-tight ${
                      i === 2 ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-900"
                    }`}
                    style={{
                      fontSize: "clamp(2.5rem, 8vw, 6.5rem)",
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          {/* Subtitle & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-14 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8"
          >
            <div className="flex flex-col items-start gap-6 max-w-xl">
              <p className="text-lg sm:text-[21px] leading-[1.65] text-zinc-900 font-normal">
                We design, build websites, run ads across <Brand id="google">Google,</Brand>{" "}
                <Brand id="youtube">YouTube</Brand> &amp; <Brand id="meta">Meta</Brand>, and print everything your brand needs to grow.
              </p>
              <div>
                <a href="#contact">
                  <MagneticButtonDemo text="Book a Call" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
