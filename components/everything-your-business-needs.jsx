'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, animate, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { Check, Heart, Lock, Search, ShoppingBag } from 'lucide-react'
import { servicePath } from '@/lib/services'

// "Everything your business needs" bento, built to the Stageshow skill
// (.claude/skills/stageshow, references/bento.md). Hero and strip, five tiles:
//
//   Tile       Span  Kind       The one thing                          Moves
//   Websites   2x1   Hero UI    a store's product page, Add to cart    button turns Added, cart badge 0 -> 1
//   SEO        1x1   Stat       Lighthouse SEO gauge at 100            ring fills, number counts up
//   Ads        1x1   Component  a Sponsored result on a search page    the ad slides into the top slot
//   Design     1x1   Object     brand colour chips                     the chips fan out
//   Print      1x1   Object     two visiting cards                     the top card slides off the foil card
//
// One browser window in the grid (the hero's). Copy is page HTML (one h3 +
// one sentence per tile, linked to its service page); every picture is
// decorative and aria-hidden. Each tile plays one beat once as it scrolls in,
// staggered in reading order. Reduced motion shows the end state.
// Facts: only "100/100 Lighthouse SEO, guaranteed" (Standard plan, lib/pricing.js).

const STEP = 110
const LEAD = 350
const ease = [0.22, 1, 0.36, 1]

function useBeat(index) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, amount: 0.45 })
    const reduce = useReducedMotion()
    const [on, setOn] = useState(false)
    useEffect(() => {
        if (!inView || reduce) return
        const t = setTimeout(() => setOn(true), LEAD + index * STEP)
        return () => clearTimeout(t)
    }, [inView, reduce, index])
    return [ref, on || !!reduce]
}

// One frame for every tile: the site's double-bezel card, a soft inner ground
// so the white product surfaces read, copy on top, picture pinned below.
function Tile({ className = '', beatRef, children }) {
    return (
        <div ref={beatRef} className={`p-[3px] rounded-[23px] sm:rounded-[27px] border border-zinc-200/50 bg-zinc-100/40 shadow-2xs ${className}`}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[20px] sm:rounded-[24px] border border-zinc-200/80 bg-[#f6f6f7]">
                {children}
            </div>
        </div>
    )
}

// Run-in copy: bold linked title, gray continuation, one size.
function Copy({ href, title, children, className = '' }) {
    return (
        <div className={`relative z-10 px-6 pt-6 text-[17px] leading-6 tracking-[-0.012em] text-pretty ${className}`}>
            <h3 className="inline font-semibold text-zinc-900">
                <Link href={href} className="hover:text-blue-600 transition-colors">
                    {title}
                </Link>
            </h3>{' '}
            <p className="inline text-zinc-500">{children}</p>
        </div>
    )
}

const bar = 'block rounded-full bg-zinc-200'

/* ---------------- Websites (hero UI) ---------------- */

function Websites() {
    const [ref, on] = useBeat(0)
    return (
        <Tile beatRef={ref} className="md:col-span-2 h-[470px] sm:h-[440px]">
            <Copy href={servicePath('website-design-development')} title="Websites & online stores." className="max-w-[480px]">
                Fast, mobile-first sites and stores with secure online payments, built to turn visitors into buyers.
            </Copy>

            <div className="relative mt-6 flex-1" aria-hidden="true">
                {/* Corner bleed: one gutter top and left, cropped right and bottom */}
                <div className="absolute left-6 top-0 h-[calc(100%+40px)] w-[calc(100%+24px)] overflow-hidden rounded-tl-[14px] bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_10px_30px_-10px_rgb(30_30_60/0.18),0_2px_6px_rgb(0_0_0/0.04)]">
                    {/* Browser chrome */}
                    <div className="flex h-10 items-center gap-3 border-b border-zinc-100 bg-zinc-50/80 pl-4 pr-16">
                        <span className="flex gap-1.5">
                            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                            <span className="size-2.5 rounded-full bg-[#febc2e]" />
                            <span className="size-2.5 rounded-full bg-[#28c840]" />
                        </span>
                        <span className="ml-2 flex h-6 items-center gap-1.5 rounded-md bg-white px-2.5 text-[12px] text-zinc-500 ring-1 ring-zinc-200/80">
                            <Lock className="size-3" strokeWidth={2.2} />
                            yourstore.in
                        </span>
                    </div>

                    {/* Store nav */}
                    <div className="flex h-11 items-center gap-5 border-b border-zinc-100 pl-5 pr-16">
                        <span className={`${bar} h-2 w-16 bg-zinc-300`} />
                        <span className="hidden sm:flex gap-4">
                            <span className={`${bar} h-1.5 w-10`} />
                            <span className={`${bar} h-1.5 w-12`} />
                            <span className={`${bar} h-1.5 w-9`} />
                        </span>
                        <span className="relative ml-auto text-zinc-700">
                            <ShoppingBag className="size-[18px]" strokeWidth={1.8} />
                            <motion.span
                                className="absolute -right-2 -top-1.5 flex size-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-semibold text-white"
                                initial={false}
                                animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }}
                                transition={{ type: 'spring', stiffness: 520, damping: 24, delay: on ? 0.35 : 0 }}
                            >
                                1
                            </motion.span>
                        </span>
                    </div>

                    {/* Product */}
                    <div className="flex gap-6 p-5">
                        <div className="relative hidden h-[236px] w-[42%] max-w-[300px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-amber-50 to-orange-100 sm:block">
                            {/* A pouch on its shelf */}
                            <span className="absolute bottom-7 left-1/2 h-[136px] w-[96px] -translate-x-1/2 rounded-[14px] rounded-t-[22px] bg-gradient-to-b from-[#d9a066] to-[#b97a3e] shadow-[0_14px_24px_-12px_rgb(120_60_10/0.55)]" />
                            <span className="absolute bottom-[78px] left-1/2 h-[46px] w-[70px] -translate-x-1/2 rounded-md bg-[#fbf6ee]" />
                            <span className="absolute bottom-[110px] left-1/2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[#b97a3e]/60" />
                            <span className="absolute bottom-[98px] left-1/2 h-1 w-7 -translate-x-1/2 rounded-full bg-[#b97a3e]/35" />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col pt-1 pr-14">
                            <span className={`${bar} h-1.5 w-14`} />
                            <span className={`${bar} mt-3.5 h-3 w-48 bg-zinc-300`} />
                            <span className={`${bar} mt-2 h-3 w-32 bg-zinc-300`} />
                            <span className={`${bar} mt-4 h-2.5 w-16 bg-zinc-800/80`} />
                            <span className="mt-4 flex gap-2">
                                <span className="h-7 w-11 rounded-lg ring-[1.5px] ring-zinc-900" />
                                <span className="h-7 w-11 rounded-lg ring-1 ring-zinc-200" />
                                <span className="h-7 w-11 rounded-lg ring-1 ring-zinc-200" />
                            </span>

                            <span className="mt-5 flex items-center gap-2">
                                <motion.span
                                    layout
                                    className={`flex h-10 items-center gap-1.5 overflow-hidden rounded-[10px] px-4 text-[14px] font-medium text-white transition-colors duration-300 ${on ? 'bg-emerald-600' : 'bg-blue-600'}`}
                                    animate={on ? { scale: [1, 0.96, 1] } : { scale: 1 }}
                                    transition={{ duration: 0.32, ease, layout: { duration: 0.3, ease } }}
                                >
                                    <AnimatePresence mode="popLayout" initial={false}>
                                        <motion.span
                                            key={on ? 'added' : 'add'}
                                            className="flex items-center gap-1.5 whitespace-nowrap"
                                            initial={{ y: 14, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: -14, opacity: 0 }}
                                            transition={{ duration: 0.28, ease }}
                                        >
                                            {on && <Check className="size-4" strokeWidth={2.4} />}
                                            {on ? 'Added to cart' : 'Add to cart'}
                                        </motion.span>
                                    </AnimatePresence>
                                </motion.span>
                                <span className="flex size-10 items-center justify-center rounded-[10px] text-zinc-500 ring-1 ring-zinc-200">
                                    <Heart className="size-4" strokeWidth={1.9} />
                                </span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Tile>
    )
}

/* ---------------- SEO (stat) ---------------- */

// The number renders as 100 on the server (crawlers and no-JS read the real
// figure); on the client it resets and counts up once in view.
function Seo() {
    const [ref, on] = useBeat(1)
    const score = useMotionValue(100)
    const shown = useTransform(score, (v) => Math.round(v))
    const ring = useTransform(score, (v) => v / 100)
    const reduce = useReducedMotion()

    useEffect(() => {
        if (reduce) return
        score.set(0)
    }, [reduce, score])

    useEffect(() => {
        if (!on || reduce) return
        const controls = animate(score, 100, { duration: 1.3, ease })
        return () => controls.stop()
    }, [on, reduce, score])

    return (
        <Tile beatRef={ref} className="h-[340px] lg:h-[440px]">
            <Copy href={servicePath('seo-services')} title="SEO that scores.">
                Every Standard website ships with a 100/100 Lighthouse SEO report, guaranteed.
            </Copy>

            <div className="flex flex-1 items-center justify-center pb-4" aria-hidden="true">
                <div className="relative size-[168px] lg:size-[196px]">
                    <svg viewBox="0 0 120 120" className="size-full -rotate-90">
                        <circle cx="60" cy="60" r="52" fill="#0cce6b" fillOpacity="0.08" stroke="#0cce6b" strokeOpacity="0.16" strokeWidth="8" />
                        <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#0cce6b" strokeWidth="8" strokeLinecap="round" style={{ pathLength: ring }} />
                    </svg>
                    <span className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.span className="text-[52px] lg:text-[60px] font-semibold leading-none tracking-tight text-[#008a3e] tabular-nums">{shown}</motion.span>
                        <span className="mt-1.5 text-[13px] font-medium text-zinc-500">SEO</span>
                    </span>
                </div>
            </div>
        </Tile>
    )
}

/* ---------------- Ads (component) ---------------- */

const organic = [
    { head: 'w-40', a: 'w-52', b: 'w-36' },
    { head: 'w-32', a: 'w-48', b: 'w-40' },
    { head: 'w-44', a: 'w-44', b: 'w-28' },
]

function Ads() {
    const [ref, on] = useBeat(2)
    return (
        <Tile beatRef={ref} className="h-[340px]">
            <Copy href={servicePath('google-ads-management')} title="Ads that reach buyers.">
                Google, YouTube and Meta campaigns, written, designed and managed.
            </Copy>

            <div className="relative mt-5 flex-1" aria-hidden="true">
                <div className="absolute left-6 top-0 w-[calc(100%+24px)] min-w-[300px] rounded-tl-[14px] bg-white p-4 pr-10 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_10px_30px_-12px_rgb(30_30_60/0.16)]">
                    <span className="flex h-9 items-center gap-2 rounded-full px-3.5 text-[13px] text-zinc-800 ring-1 ring-zinc-200">
                        <Search className="size-3.5 text-zinc-400" strokeWidth={2.2} />
                        cake shop near me
                    </span>

                    <motion.div
                        initial={false}
                        animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
                        transition={{ duration: 0.5, ease }}
                        className="overflow-hidden"
                    >
                        <div className="pt-4">
                            <span className="block text-[11px] font-semibold text-zinc-900">Sponsored</span>
                            <span className="mt-1.5 flex items-center gap-2">
                                <span className="size-4 rounded-full bg-gradient-to-br from-pink-300 to-rose-400" />
                                <span className="text-[12px] text-zinc-600">yourbakery.in</span>
                            </span>
                            <span className="mt-1 block whitespace-nowrap text-[15px] leading-5 text-[#1a0dab]">Fresh Cakes, Delivered Today</span>
                            <span className={`${bar} mt-2 h-1.5 w-48`} />
                        </div>
                    </motion.div>

                    {organic.map((r, i) => (
                        <div key={i} className="pt-4">
                            <span className="flex items-center gap-2">
                                <span className="size-4 rounded-full bg-zinc-200" />
                                <span className={`${bar} h-1.5 w-20`} />
                            </span>
                            <span className={`${bar} mt-2 h-2 ${r.head} bg-[#1a0dab]/20`} />
                            <span className={`${bar} mt-2 h-1.5 ${r.a}`} />
                            <span className={`${bar} mt-1.5 h-1.5 ${r.b}`} />
                        </div>
                    ))}
                </div>
            </div>
        </Tile>
    )
}

/* ---------------- Design (object) ---------------- */

const chips = [
    { color: '#2563eb', hex: '#2563EB', rest: { x: 0, rotate: 0 }, fan: { x: -78, rotate: -12, y: 10 } },
    { color: '#f59e0b', hex: '#F59E0B', rest: { x: 0, rotate: 0 }, fan: { x: 78, rotate: 12, y: 10 } },
    { color: '#18181b', hex: '#18181B', rest: { x: 0, rotate: 0 }, fan: { x: 0, rotate: 0, y: -6 } },
]

function Design() {
    const [ref, on] = useBeat(3)
    return (
        <Tile beatRef={ref} className="h-[340px]">
            <Copy href={servicePath('logo-design-branding')} title="Brand identity & UI/UX.">
                Logos, colour systems and screens that make you look established.
            </Copy>

            <div className="relative flex-1" aria-hidden="true">
                {chips.map((c, i) => (
                    <motion.div
                        key={c.hex}
                        className="absolute bottom-[-34px] left-1/2 -ml-[62px] w-[124px] rounded-[14px] bg-white p-1.5 pb-3 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_12px_28px_-10px_rgb(30_30_60/0.25)]"
                        style={{ zIndex: i, transformOrigin: '50% 100%' }}
                        initial={false}
                        animate={on ? c.fan : c.rest}
                        transition={{ duration: 0.7, ease, delay: on ? i * 0.06 : 0 }}
                    >
                        <span className="block h-[112px] rounded-[10px]" style={{ background: c.color }} />
                        <span className="mt-2.5 block px-1.5 font-mono text-[11px] font-medium text-zinc-800">{c.hex}</span>
                        <span className={`${bar} mx-1.5 mt-1.5 h-1.5 w-12`} />
                    </motion.div>
                ))}
            </div>
        </Tile>
    )
}

/* ---------------- Print (object) ---------------- */

function FoilMark({ className = '' }) {
    return (
        <svg viewBox="0 0 32 32" className={className}>
            <defs>
                <linearGradient id="foil-gold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#f3e2b0" />
                    <stop offset="0.5" stopColor="#d9bc78" />
                    <stop offset="1" stopColor="#b8954f" />
                </linearGradient>
            </defs>
            <circle cx="16" cy="16" r="13" fill="none" stroke="url(#foil-gold)" strokeWidth="2" />
            <path d="M16 7.5 22.5 16 16 24.5 9.5 16Z" fill="url(#foil-gold)" />
        </svg>
    )
}

function Print() {
    const [ref, on] = useBeat(4)
    return (
        <Tile beatRef={ref} className="h-[340px]">
            <Copy href={servicePath('visiting-card-printing')} title="Print & packaging.">
                Visiting cards with foil and UV finish, packaging, flex banners and signboards.
            </Copy>

            <div className="relative flex-1" aria-hidden="true">
                {/* Foil card underneath */}
                <div className="absolute bottom-9 left-1/2 -ml-[112px] h-[128px] w-[224px] -rotate-[7deg] rounded-[12px] bg-gradient-to-br from-zinc-800 to-zinc-950 p-4 shadow-[0_16px_30px_-14px_rgb(0_0_0/0.6)]">
                    <FoilMark className="size-7" />
                    <span className="absolute bottom-4 left-4 block h-1.5 w-20 rounded-full bg-[#d9bc78]/70" />
                    <span className="absolute bottom-[30px] left-4 block h-2 w-28 rounded-full bg-[#d9bc78]" />
                </div>

                {/* Paper card on top: slides off to reveal the foil */}
                <motion.div
                    className="absolute bottom-6 left-1/2 -ml-[112px] h-[128px] w-[224px] rounded-[12px] bg-white p-4 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_16px_30px_-14px_rgb(30_30_60/0.35)]"
                    initial={false}
                    animate={on ? { x: 46, y: -14, rotate: 6 } : { x: 0, y: 0, rotate: -7 }}
                    transition={{ duration: 0.8, ease }}
                >
                    <span className="block h-2 w-24 rounded-full bg-zinc-800" />
                    <span className={`${bar} mt-2 h-1.5 w-16`} />
                    <span className="absolute bottom-4 left-4 flex flex-col gap-1.5">
                        <span className={`${bar} h-1.5 w-28`} />
                        <span className={`${bar} h-1.5 w-20`} />
                    </span>
                    <span className="absolute right-4 top-4 size-5 rounded-full bg-blue-600/90" />
                </motion.div>
            </div>
        </Tile>
    )
}

export default function EverythingYourBusinessNeeds() {
    return (
        <section id="services" className="w-full bg-[#fafaf9] pt-14 sm:pt-32 md:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-zinc-200/80">
            <div className="max-w-6xl mx-auto flex flex-col gap-7 sm:gap-9">
                {/* Header with Heading Left + Mandatory Description Right */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-5 border-b border-zinc-200/80">
                    <div className="max-w-xl">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900 leading-[1.15]">
                            Everything your business needs to{' '}
                            <span className="inline-flex items-center gap-[0.22em] align-baseline">
                                <span className="inline-flex items-center justify-center w-[0.82em] h-[0.82em] rounded-[24%] bg-gradient-to-b from-[#2BA6FF] via-[#0D7CFF] to-[#0055F6] shadow-[0_3px_12px_rgba(0,102,246,0.32),inset_0_1px_1px_rgba(255,255,255,0.4)] shrink-0 self-center translate-y-[0.02em]">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[56%] h-[56%] text-white drop-shadow-[0_1px_2px_rgba(0,20,100,0.2)]">
                                        <path d="M13 2.5L4.5 13.5h6l-1.5 8 9-11h-6.5l2-8z" />
                                    </svg>
                                </span>
                                <span className="bg-gradient-to-r from-[#00A3FF] via-[#1D6CFF] to-[#4054FF] bg-clip-text text-transparent">
                                    Grow
                                </span>
                            </span>
                        </h2>
                    </div>
                    <div className="max-w-md">
                        <p className="text-[17px] sm:text-lg text-zinc-600 leading-relaxed font-normal">
                            Design, development, performance marketing, and premium print. One dedicated team to grow your brand online and offline.
                        </p>
                    </div>
                </div>

                {/* Hero and strip: 1 column, then 2, then 3 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                    <Websites />
                    <Seo />
                    <Ads />
                    <Design />
                    <Print />
                </div>
            </div>
        </section>
    )
}
