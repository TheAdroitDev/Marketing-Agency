'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Plus } from 'lucide-react'
import { MorphIcon } from 'morphicons/react'
import { Menu as LucideMenu, X as LucideX } from 'lucide'
import {
    IconBrandWhatsapp,
    IconWorldWww,
    IconShoppingBag,
    IconLayoutDashboard,
    IconBrandGoogle,
    IconBrandYoutube,
    IconBrandMeta,
    IconSearch,
    IconVectorBezier2,
    IconPhotoEdit,
    IconLayout,
    IconId,
    IconFileText,
    IconFlag3,
    IconPackage,
    IconToolsKitchen2,
    IconBuildingStore,
    IconPoint,
    IconDeviceDesktop,
    IconSpeakerphone,
    IconPalette,
    IconPrinter,
} from '@tabler/icons-react'
import MagneticButtonDemo from '@/components/magnetic-button-demo'
import { categories, servicesByCategory, servicePath } from '@/lib/services'
import { waLink, formatINR } from '@/lib/site'
import { priceRange } from '@/lib/pricing'

// One icon + color per service slug. Ad platforms use their brand marks and brand colors;
// the rest get a distinct accent so each row is recognisable at a glance.
const serviceIcons = {
    'website-design-development': [IconWorldWww, '#2563eb'],
    'ecommerce-website-development': [IconShoppingBag, '#059669'],
    'web-portals-web-apps': [IconLayoutDashboard, '#7c3aed'],
    'google-ads-management': [IconBrandGoogle, '#4285f4'],
    'youtube-ads': [IconBrandYoutube, '#ff0000'],
    'meta-ads': [IconBrandMeta, '#0866ff'],
    'seo-services': [IconSearch, '#d97706'],
    'logo-design-branding': [IconVectorBezier2, '#db2777'],
    'graphic-design': [IconPhotoEdit, '#ea580c'],
    'ui-ux-design': [IconLayout, '#0891b2'],
    'visiting-card-printing': [IconId, '#4f46e5'],
    'stationery-printing': [IconFileText, '#0d9488'],
    'banner-flex-printing': [IconFlag3, '#dc2626'],
    'packaging-printing': [IconPackage, '#b45309'],
    'food-packaging-printing': [IconToolsKitchen2, '#16a34a'],
    signboards: [IconBuildingStore, '#ca8a04'],
}

// Each category gets an icon and accent color in the menu rail.
const categoryMeta = {
    web: [IconDeviceDesktop, '#2563eb'],
    marketing: [IconSpeakerphone, '#ea580c'],
    design: [IconPalette, '#db2777'],
    print: [IconPrinter, '#0d9488'],
}

// Services that have a page but are left out of the menus to keep them short.
const hiddenInNav = new Set(['stationery-printing'])

const groups = categories.map((c) => ({
    id: c.id,
    label: c.label,
    title: c.title,
    desc: c.desc,
    items: servicesByCategory(c.id).filter((s) => !hiddenInNav.has(s.slug)).map((s) => ({
        href: servicePath(s.slug),
        title: s.name,
        desc: s.navDesc,
        Icon: serviceIcons[s.slug]?.[0] ?? IconPoint,
        color: serviceIcons[s.slug]?.[1] ?? '#52525b',
    })),
}))

const directLinks = [
    { href: '/#projects', label: 'Results' },
    { href: '/pricing', label: 'Pricing' },
]

// Isometric icon: three stacked slabs seen in orthographic 3D (rotateX 55° / rotateZ -45°, no
// perspective), with the glyph lying on the top face. Grey at rest; on hover the slabs lift apart
// and pick up the service color.
// Each slab is a face plus a darker "edge" face 2px below it, which reads as thickness.
const ease = 'duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
const face = `absolute inset-0 rounded-[8px] transition-[transform,background-color,border-color] ${ease}`

function IconTile({ Icon, color }) {
    return (
        <span style={{ '--c': color }} className="relative shrink-0 size-10 flex items-center justify-center" aria-hidden="true">
            {/* soft ground shadow, stays on the floor */}
            <span className="absolute size-[27px] translate-y-[9px] [transform:rotateX(55deg)_rotateZ(-45deg)] rounded-[7px] bg-zinc-900/15 blur-[3px] transition-colors duration-300 group-hover/item:bg-[color-mix(in_oklab,var(--c)_35%,transparent)]" />
            <span className="relative size-[27px] translate-y-[5px] transform-3d [transform:rotateX(55deg)_rotateZ(-45deg)]">
                {/* bottom slab */}
                <span className={`${face} bg-zinc-400 [transform:translateZ(-2px)] group-hover/item:bg-[color-mix(in_oklab,var(--c)_70%,black)]`} />
                <span className={`${face} bg-zinc-300 [transform:translateZ(0px)] group-hover/item:bg-[color-mix(in_oklab,var(--c)_75%,white)]`} />
                {/* middle slab */}
                <span className={`${face} bg-zinc-300 [transform:translateZ(3px)] group-hover/item:[transform:translateZ(6px)] group-hover/item:bg-[color-mix(in_oklab,var(--c)_55%,black)]`} />
                <span className={`${face} bg-zinc-200 border border-white/70 [transform:translateZ(5px)] group-hover/item:[transform:translateZ(8px)] group-hover/item:bg-[color-mix(in_oklab,var(--c)_40%,white)]`} />
                {/* top slab with the glyph */}
                <span className={`${face} bg-zinc-400 [transform:translateZ(8px)] group-hover/item:[transform:translateZ(12px)] group-hover/item:bg-[color-mix(in_oklab,var(--c)_45%,white)]`} />
                <span
                    className={`${face} flex items-center justify-center bg-white border border-zinc-300 text-zinc-700 [transform:translateZ(10px)] group-hover/item:[transform:translateZ(14px)] group-hover/item:bg-[color-mix(in_oklab,var(--c)_8%,white)] group-hover/item:border-[color-mix(in_oklab,var(--c)_40%,white)] group-hover/item:text-(--c)`}
                >
                    <Icon className="size-[17px] transition-colors duration-300" stroke={2} />
                </span>
            </span>
        </span>
    )
}

function ServiceRow({ item }) {
    return (
        <span className="relative z-10 flex items-center gap-3.5">
            <IconTile Icon={item.Icon} color={item.color} />
            <span className="min-w-0">
                <span className="block text-[15px] font-semibold leading-tight text-zinc-900 transition-colors group-hover/item:text-blue-600">
                    {item.title}
                </span>
                <span className="mt-1 block text-[13.5px] leading-snug text-zinc-500">{item.desc}</span>
            </span>
        </span>
    )
}

// Desktop "Services" mega menu: a category rail on the left and the active category's services
// in two columns on the right, over a footer strip with plus marks where the lines meet.
// Opens after a short hover delay and closes after a slightly longer one, so moving the
// mouse across the bar never flashes it open. The panel stays in the DOM (hidden with
// opacity) so crawlers can follow every service link.
const OPEN_DELAY = 90
const CLOSE_DELAY = 160
const RAIL_DELAY = 70

function GridMark({ className = '' }) {
    return (
        <span aria-hidden="true" className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fbfbfb] p-px text-zinc-700 ${className}`}>
            <Plus className="size-4" strokeWidth={2} />
        </span>
    )
}

function FooterCell({ title, desc, children }) {
    return (
        <>
            <span className="min-w-0">
                <span className="block text-[14px] font-medium text-zinc-900">{title}</span>
                <span className="block text-[13px] text-zinc-600">{desc}</span>
            </span>
            {children}
        </>
    )
}

const cellClass = 'group/cell flex items-center justify-between gap-3 px-5 xl:px-6 py-4 transition-colors duration-150 hover:bg-white outline-none focus-visible:bg-white'
// Critically damped: the hover pill glides without bouncing.
const spring = { type: 'spring', stiffness: 520, damping: 44 }

function ServicesMenu() {
    const [open, setOpen] = useState(false)
    const [hovered, setHovered] = useState(null)
    const [active, setActive] = useState(groups[0].id)
    const timer = useRef(null)
    const railTimer = useRef(null)
    const wrapRef = useRef(null)

    // A short delay on rail hover, so moving the mouse diagonally from a category to its
    // services doesn't flip to the category it passes over.
    const pickCategory = (id, delay) => {
        clearTimeout(railTimer.current)
        if (!delay) return setActive(id)
        railTimer.current = setTimeout(() => setActive(id), delay)
    }
    useEffect(() => () => clearTimeout(railTimer.current), [])

    const schedule = (next, delay) => {
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setOpen(next), delay)
    }
    const close = () => {
        clearTimeout(timer.current)
        setOpen(false)
    }
    useEffect(() => () => clearTimeout(timer.current), [])

    useEffect(() => {
        if (!open) return
        const onKey = (e) => {
            if (e.key !== 'Escape') return
            close()
            wrapRef.current?.querySelector('button')?.focus()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    const wa = waLink("Hi AK Prints! I'm not sure which service I need. Can you help?")

    return (
        <div
            ref={wrapRef}
            onMouseEnter={() => schedule(true, OPEN_DELAY)}
            onMouseLeave={() => schedule(false, CLOSE_DELAY)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
        >
            <button
                type="button"
                aria-expanded={open}
                aria-controls="services-menu"
                onClick={() => {
                    clearTimeout(timer.current)
                    setOpen((o) => !o)
                }}
                className={`flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-[15px] xl:text-[16px] font-semibold transition-colors cursor-pointer ${
                    open ? 'text-zinc-950' : 'text-zinc-600 hover:text-zinc-950'
                }`}
            >
                <span>Services</span>
                <ChevronDown className={`size-3.5 transition-transform duration-200 ease-out ${open ? 'rotate-180 text-zinc-700' : 'text-zinc-400'}`} />
            </button>

            {/* Centered under the Services button. Category rail on the left, the hovered
                category's services in two columns on the right. */}
            <div
                id="services-menu"
                inert={!open}
                className={`absolute inset-x-0 top-full pt-2.5 z-50 transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 pointer-events-none'
                }`}
            >
                <div className="p-[3px] rounded-[22px] border border-zinc-300 bg-zinc-100/70 shadow-[0_16px_48px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)]">
                    <div className="overflow-hidden rounded-[19px] bg-white border border-zinc-200/40">
                        <div className="grid grid-cols-[16rem_minmax(0,1fr)]">
                            {/* Rail */}
                            <div role="tablist" aria-orientation="vertical" aria-label="Service categories" className="border-r border-zinc-200/80 bg-[#fbfbfb] p-2 space-y-0.5">
                                {groups.map((group) => {
                                    const isActive = active === group.id
                                    const [CatIcon, catColor] = categoryMeta[group.id] ?? [IconPoint, '#52525b']
                                    return (
                                        <button
                                            key={group.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            aria-controls={`services-panel-${group.id}`}
                                            onMouseEnter={() => pickCategory(group.id, RAIL_DELAY)}
                                            onMouseLeave={() => clearTimeout(railTimer.current)}
                                            onFocus={() => pickCategory(group.id, 0)}
                                            onClick={() => pickCategory(group.id, 0)}
                                            style={{ '--c': catColor }}
                                            className={`flex w-full items-center gap-3 rounded-xl border px-2.5 py-2.5 text-left cursor-pointer outline-none transition-colors duration-150 ${
                                                isActive
                                                    ? 'bg-[color-mix(in_oklab,var(--c)_8%,white)] border-[color-mix(in_oklab,var(--c)_28%,white)]'
                                                    : 'border-transparent hover:bg-white'
                                            }`}
                                        >
                                            <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[color-mix(in_oklab,var(--c)_14%,white)] text-(--c)">
                                                <CatIcon className="size-[18px]" stroke={1.9} aria-hidden="true" />
                                            </span>
                                            <span className="min-w-0">
                                                <span className={`block text-[15px] font-semibold ${isActive ? 'text-zinc-950' : 'text-zinc-800'}`}>{group.label}</span>
                                                <span className="mt-0.5 block text-[12.5px] leading-snug text-zinc-600 text-pretty">{group.title}</span>
                                            </span>
                                        </button>
                                    )
                                })}
                            </div>

                            {/* Panels. All four stay in the HTML for crawlers; only the active one is shown (no
                                switch animation, to keep motion calm). */}
                            <div className="p-3" onMouseLeave={() => setHovered(null)}>
                                {groups.map((group) => {
                                    const isActive = active === group.id
                                    const catColor = categoryMeta[group.id]?.[1] ?? '#52525b'
                                    return (
                                        <div key={group.id} id={`services-panel-${group.id}`} role="tabpanel" hidden={!isActive}>
                                            <p className="px-2 pt-1 pb-3 text-[13.5px] text-zinc-600 text-pretty">
                                                <span className="font-semibold" style={{ color: catColor }}>
                                                    {group.label}.
                                                </span>{' '}
                                                {group.desc}
                                            </p>
                                            <ul className="grid grid-cols-3 gap-1">
                                                {group.items.map((item) => (
                                                    <li key={item.href}>
                                                        <Link
                                                            href={item.href}
                                                            onClick={close}
                                                            onMouseEnter={() => setHovered(item.href)}
                                                            onFocus={() => setHovered(item.href)}
                                                            className="group/item relative block rounded-xl px-2 py-2 outline-none"
                                                        >
                                                            {hovered === item.href && (
                                                                <motion.span
                                                                    layoutId="services-hover"
                                                                    transition={spring}
                                                                    style={{ '--c': item.color }}
                                                                    className="absolute inset-0 rounded-xl bg-[color-mix(in_oklab,var(--c)_7%,white)]"
                                                                    aria-hidden="true"
                                                                />
                                                            )}
                                                            <span className="relative z-10 flex items-center gap-3">
                                                                <IconTile Icon={item.Icon} color={item.color} />
                                                                <span className="min-w-0">
                                                                    <span
                                                                        style={{ '--c': item.color }}
                                                                        className="block text-[15px] font-semibold leading-tight text-zinc-900 transition-colors group-hover/item:text-(--c)"
                                                                    >
                                                                        {item.title}
                                                                    </span>
                                                                    <span className="mt-1 block text-[13px] leading-snug text-zinc-600 text-pretty">{item.desc}</span>
                                                                </span>
                                                            </span>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Footer strip: its first divider continues the rail line, plus marks where lines meet. */}
                        <div className="relative grid grid-cols-[16rem_minmax(0,1fr)_minmax(0,1fr)] divide-x divide-zinc-200/80 border-t border-zinc-200/80 bg-[#fbfbfb]">
                            <GridMark className="left-[16rem] top-0" />
                            <GridMark className="left-[calc(16rem+(100%-16rem)/2)] top-0" />
                            <Link href="/services" onClick={close} className={cellClass}>
                                <FooterCell title="All services" desc="Web, ads, design, print" />
                            </Link>
                            <Link href="/pricing" onClick={close} className={cellClass}>
                                <FooterCell title="Pricing" desc={<>Websites from <span className="font-medium text-blue-600">{formatINR(priceRange.low)}</span></>} />
                            </Link>
                            <a href={wa} target="_blank" rel="noopener noreferrer" onClick={close} className={cellClass}>
                                <FooterCell title="Not sure what you need?" desc="Ask us on WhatsApp">
                                    <IconBrandWhatsapp
                                        className="size-[18px] shrink-0 text-emerald-600"
                                        aria-hidden="true"
                                    />
                                </FooterCell>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function MobileMenu({ onNavigate }) {
    const [openGroup, setOpenGroup] = useState(null)

    return (
        <div className="divide-y divide-zinc-100">
            {groups.map((group) => {
                const open = openGroup === group.id
                const panelId = `mobile-nav-${group.id}`
                return (
                    <div key={group.id}>
                        <button
                            type="button"
                            onClick={() => setOpenGroup(open ? null : group.id)}
                            aria-expanded={open}
                            aria-controls={panelId}
                            className="flex w-full items-center justify-between px-2 py-3.5 text-left text-[17px] font-semibold text-zinc-900 cursor-pointer"
                        >
                            <span>{group.label}</span>
                            <ChevronDown
                                className={`size-4 text-zinc-400 transition-transform duration-300 ease-out ${open ? 'rotate-180 text-zinc-700' : ''}`}
                            />
                        </button>
                        <AnimatePresence initial={false}>
                            {open && (
                                <motion.div
                                    id={panelId}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden"
                                >
                                    <div className="pb-3 space-y-0.5">
                                        {group.items.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={onNavigate}
                                                className="group/item block rounded-xl px-2 py-2.5 transition-colors hover:bg-zinc-100 active:bg-zinc-100"
                                            >
                                                <ServiceRow item={item} />
                                            </Link>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )
            })}

            {directLinks.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    onClick={onNavigate}
                    className="block px-2 py-3.5 text-[17px] font-semibold text-zinc-900"
                >
                    {link.label}
                </Link>
            ))}

            {/* Same magnetic "Book a Call" button as the hero. Scrolls to the booking section on this page
                (every PageShell page has #contact); falls back to the home page's one if it's missing. */}
            <div className="pt-4 pb-1">
                <Link
                    href="/#contact"
                    onClick={(e) => {
                        const target = document.getElementById('contact')
                        onNavigate()
                        if (target) {
                            e.preventDefault()
                            // Wait for the menu's exit animation; scrolling while the tapped link is
                            // being unmounted gets cancelled on real taps.
                            setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 240)
                        }
                    }}
                    className="block"
                >
                    <MagneticButtonDemo text="Book a Call" />
                </Link>
            </div>
        </div>
    )
}

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Menu links close it on click; also close on Escape and when the viewport grows to desktop.
    useEffect(() => {
        if (!mobileMenuOpen) return
        const onKey = (e) => e.key === 'Escape' && setMobileMenuOpen(false)
        const mq = window.matchMedia('(min-width: 1024px)')
        const onMq = (e) => e.matches && setMobileMenuOpen(false)
        window.addEventListener('keydown', onKey)
        mq.addEventListener('change', onMq)
        return () => {
            window.removeEventListener('keydown', onKey)
            mq.removeEventListener('change', onMq)
        }
    }, [mobileMenuOpen])

    const wa = waLink()
    const close = () => setMobileMenuOpen(false)

    return (
        <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
            <nav
                aria-label="Main"
                className={`relative max-w-6xl mx-auto rounded-[22px] pl-4 pr-2.5 sm:px-6 py-2 sm:py-2.5 flex justify-between items-center gap-3 pointer-events-auto transition-all duration-300 ease-out border ${
                    scrolled || mobileMenuOpen
                        ? 'bg-white/75 backdrop-blur-2xl backdrop-saturate-[190%] border-white/85 shadow-[0_12px_40px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.04),inset_0_1px_1.5px_rgba(255,255,255,0.95)]'
                        : 'bg-transparent border-transparent shadow-none backdrop-blur-none hover:bg-white/75 hover:backdrop-blur-2xl hover:backdrop-saturate-[190%] hover:border-white/85 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.04),inset_0_1px_1.5px_rgba(255,255,255,0.95)]'
                }`}
            >
                <Link href="/" className="flex items-center group shrink-0" aria-label="AK Prints home">
                    <Image
                        src="/ak-logo-2.png"
                        alt="AK Prints"
                        width={108}
                        height={36}
                        priority
                        className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform"
                    />
                </Link>

                {/* Desktop links. Top-level items only change text color on hover (no background pill, by owner's choice). */}
                <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
                    <ServicesMenu />

                    {directLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="px-2.5 xl:px-3 py-1.5 rounded-full text-[15px] xl:text-[16px] font-semibold text-zinc-600 hover:text-zinc-950 focus-visible:text-zinc-950 transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <div className="hidden sm:block">
                        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat with AK Prints on WhatsApp">
                            <MagneticButtonDemo text="WhatsApp" variant="whatsapp" />
                        </a>
                    </div>

                    <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat with AK Prints on WhatsApp"
                        className="sm:hidden h-9 px-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors shadow-xs"
                    >
                        <IconBrandWhatsapp className="w-4 h-4" />
                        <span className="max-[359px]:hidden">WhatsApp</span>
                    </a>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((o) => !o)}
                        className="lg:hidden w-9 h-9 rounded-full bg-white/90 border border-zinc-200/90 flex items-center justify-center text-zinc-800 hover:text-zinc-950 transition-colors cursor-pointer shadow-xs"
                        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <MorphIcon icon={mobileMenuOpen ? LucideX : LucideMenu} size={18} strokeWidth={2.2} className="text-zinc-800" />
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-6xl mx-auto mt-2 rounded-[22px] bg-white border border-zinc-200 shadow-[0_12px_40px_rgba(0,0,0,0.1)] px-3 py-2 sm:px-5 sm:py-3 pointer-events-auto lg:hidden max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain"
                    >
                        <MobileMenu onNavigate={close} />
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
