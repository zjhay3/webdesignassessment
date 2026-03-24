'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import emailjs from '@emailjs/browser'

//DATA

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about' },
  { label: 'Reviews',  href: '#reviews' },
  { label: 'Contact',  href: '#contact' },
]

const SERVICES = [
  { id: 'leak-repair',       title: 'Leak Repair',       tag: null,     image: '/images/leak-repair.png',       description: 'Fast detection and repair of leaks in pipes, faucets, and fixtures before they cause costly water damage.',                            icon: <WaterDropIcon /> },
  { id: 'bathroom-plumbing', title: 'Bathroom Plumbing', tag: null,     image: '/images/bathroom-plumbing.png', description: 'Installation and repair of showers, bathtubs, toilets, and sinks with premium fixtures and reliable craftsmanship.',              icon: <BathIcon /> },
  { id: 'water-heater',      title: 'Water Heater',      tag: null,     image: '/images/water-heater.png',      description: 'Repair, maintenance, and replacement of all water heater types — tank, tankless, solar, and heat pump systems.',                 icon: <SunIcon /> },
  { id: 'pipe-replacement',  title: 'Pipe Replacement',  tag: null,     image: '/images/pipe-replacement.png',  description: 'Full replacement of aging, corroded, or damaged pipe systems with modern, long-lasting materials.',                             icon: <PipeIcon /> },
  { id: 'drain-cleaning',    title: 'Drain Cleaning',    tag: null,     image: '/images/drain-cleaning.png',    description: 'Professional unclogging and cleaning for all drain types, from kitchen sinks to main sewer lines.',                             icon: <DrainIcon /> },
  { id: 'emergency-service', title: 'Emergency Service', tag: '24/7',   image: '/images/emergency-service.png', description: '24/7 emergency plumbing for urgent situations — we arrive fast, fix right, and leave clean.',                                  icon: <AlertIcon /> },
]

const REVIEWS = [
  { name: 'Sarah M.',  location: 'Austin, TX',     initials: 'SM', color: 'bg-blue-600',    text: 'They fixed our burst pipe in under an hour. Incredible response time and very professional. Will use FlowFix for every plumbing need.' },
  { name: 'James B.',  location: 'Round Rock, TX', initials: 'JB', color: 'bg-emerald-600', text: 'Fair pricing and great work. FlowFix installed our new water heater with no issues at all. Straightforward and honest — exactly what you want.' },
  { name: 'Linda K.',  location: 'Cedar Park, TX', initials: 'LK', color: 'bg-violet-600',  text: 'Used them three times now. Always on time and they always clean up after themselves. That kind of care is rare. Highly recommended.' },
  { name: 'David T.',  location: 'Austin, TX',     initials: 'DT', color: 'bg-rose-600',    text: 'Called for an emergency on a Sunday night. They showed up within 20 minutes and fixed everything. Saved us from a flooded basement.' },
]

const CONTACT_INFO = [
  { label: 'Phone',   value: '(512) 302-0198',                   href: 'tel:+15123020198',                                         icon: <PhoneIcon /> },
  { label: 'Email',   value: 'info@flowfixplumbing.com',          href: 'mailto:info@flowfixplumbing.com',                          icon: <MailIcon /> },
  { label: 'Address', value: '747 Pipe Lane, Austin TX 78701',    href: 'https://maps.google.com/?q=747+Pipe+Lane+Austin+TX+78701', icon: <PinIcon /> },
  { label: 'Hours',   value: 'Mon–Sat 7AM–7PM · Emergency 24/7', href: null,                                                       icon: <ClockIcon /> },
]

const STATS = [
  { value: 15,   suffix: '+',   label: 'Years Experience' },
  { value: 5000, suffix: '+',   label: 'Jobs Completed' },
  { value: 200,  suffix: '+',   label: 'Happy Customers' },
  { value: 30,   suffix: 'min', label: 'Avg. Response Time' },
]

const TYPEWRITER_WORDS = ['Leak Repair','Drain Cleaning','Water Heater','Pipe Replacement','Bathroom Plumbing','Emergency Service']

const SERVICE_DETAILS = {
  'leak-repair':       { bullets:['Pipe & fitting leaks','Faucet & valve repair','Slab leak detection','Water meter checks'],       time:'Same day', price:'From $89'  },
  'bathroom-plumbing': { bullets:['Toilet install & repair','Shower & tub fixtures','Sink & vanity work','Full bathroom remodels'], time:'1–2 days',  price:'From $149' },
  'water-heater':      { bullets:['Tank & tankless units','Flush & maintenance','Anode rod replacement','Full replacement'],        time:'Same day', price:'From $199' },
  'pipe-replacement':  { bullets:['Copper & PEX re-pipe','Corroded pipe removal','Full house re-pipe','Pressure testing'],          time:'1–3 days',  price:'From $299' },
  'drain-cleaning':    { bullets:['Kitchen & bath drains','Main sewer line','Hydro-jetting','Camera inspection'],                   time:'Same day', price:'From $99'  },
  'emergency-service': { bullets:['Burst pipes','Flooding & backups','Gas line issues','No hot water'],                             time:'< 30 min',  price:'Call for quote'},
}

const MARQUEE_ITEMS = [
  '⚡ 24/7 Emergency Service', '✦ Licensed & Insured', '⚡ 30-Min Response Time', '✦ 15+ Years in Austin',
  '⚡ 5,000+ Jobs Done', '✦ No Hidden Fees', '⚡ Same-Day Service', '✦ Family Owned',
  '⚡ Free Estimates', '✦ 5-Star Rated', '⚡ All Plumbing Types', '✦ Satisfaction Guaranteed',
]

//ICONS

function WaterDropIcon() { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3C12 3 5 10.5 5 15a7 7 0 0014 0c0-4.5-7-12-7-12z" /></svg> }
function BathIcon()      { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 11h16M4 11V7a1 1 0 011-1h3M4 11v5a2 2 0 002 2h12a2 2 0 002-2v-5M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2" /></svg> }
function SunIcon()       { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1M4.22 4.22l.707.707M18.364 18.364l.707.707M1 12h1m20 0h1M4.22 19.778l.707-.707M18.364 5.636l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" /></svg> }
function PipeIcon()      { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" /><circle cx="17.5" cy="18" r="2.5" /></svg> }
function DrainIcon()     { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16s1-2 4-2 4 2 4 2M8 12s1-2 4-2 4 2 4 2M8 8s1-2 4-2 4 2 4 2" /></svg> }
function AlertIcon()     { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg> }
function PhoneIcon()     { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg> }
function MailIcon()      { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> }
function PinIcon()       { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> }
function ClockIcon()     { return <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> }
function ArrowRight()    { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg> }
function Stars()         { return <div className="flex gap-0.5">{[...Array(5)].map((_,i)=><svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}</div> }

//HELPERS

function SectionLabel({ children, light = false }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold text-xs tracking-widest uppercase mb-3 ${light ? 'text-orange-400' : 'text-blue-600'}`}>
      <svg className={`w-2 h-2 ${light ? 'fill-orange-400' : 'fill-blue-600'}`} viewBox="0 0 6 6"><circle cx="3" cy="3" r="3"/></svg>
      {children}
    </span>
  )
}

function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { setVisible(e.isIntersecting) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

function useTypewriter(words, speed = 80, pause = 1800) {
  const [display, setDisplay]   = useState('')
  const [wordIdx, setWordIdx]   = useState(0)
  const [charIdx, setCharIdx]   = useState(0)
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word  = words[wordIdx]
    const delay = deleting ? speed / 2 : (charIdx === word.length ? pause : speed)
    const t = setTimeout(() => {
      if (!deleting && charIdx < word.length)      { setDisplay(word.slice(0, charIdx + 1)); setCharIdx(c => c + 1) }
      else if (!deleting && charIdx === word.length){ setDeleting(true) }
      else if (deleting && charIdx > 0)             { setDisplay(word.slice(0, charIdx - 1)); setCharIdx(c => c - 1) }
      else                                           { setDeleting(false); setWordIdx(i => (i + 1) % words.length) }
    }, delay)
    return () => clearTimeout(t)
  }, [words, wordIdx, charIdx, deleting, speed, pause])
  return display
}

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const [ref, visible] = useReveal(0.3)
  useEffect(() => {
    if (!visible) return
    const duration = 1800
    const steps = 60
    const inc = target / steps
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + inc, target)
      setCount(Math.floor(current))
      if (current >= target) clearInterval(timer)
    }, duration / steps)
    return () => clearInterval(timer)
  }, [visible, target])
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

// 3D Tilt card hook
function useTilt() {
  const ref = useRef(null)
  const handleMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width  - 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5
    el.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale3d(1.03,1.03,1.03)`
  }, [])
  const handleMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)'
  }, [])
  return { ref, handleMouseMove, handleMouseLeave }
}

//NAVBAR

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const [active, setActive]     = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.slice(1))
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 sm:h-16 lg:h-20">
        <a href="#" className="flex items-center">
          <img src="/images/flowfix.png" alt="FlowFix Plumbing"
            className={`h-9 sm:h-11 w-auto transition-all duration-300 ${scrolled ? 'brightness-100' : 'brightness-0 invert'}`} />
        </a>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href}
              className={`text-sm font-medium transition-all relative group ${scrolled ? 'text-slate-700 hover:text-orange-500' : 'text-white/90 hover:text-white'} ${active === l.href.slice(1) ? (scrolled ? 'text-orange-500' : 'text-white') : ''}`}>
              {l.label}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-orange-500 transition-all duration-300 ${active === l.href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 lg:gap-4">
          <a href="tel:+15123020198"
            className={`text-sm font-semibold transition-colors hover:text-orange-500 ${scrolled ? 'text-slate-700' : 'text-white/90'}`}>
            (512) 302-0198
          </a>
          <a href="#contact"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 lg:px-5 lg:py-2.5 rounded-full transition-all shadow-lg shadow-orange-400/30 hover:-translate-y-0.5 hover:shadow-orange-400/50 whitespace-nowrap">
            Free Quote
          </a>
        </div>

        <button onClick={() => setOpen(!open)}
          className={`md:hidden p-2 rounded-md transition-colors ${scrolled ? 'text-slate-700' : 'text-white'}`}
          aria-label="Toggle menu">
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className={`block h-0.5 bg-current rounded transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 bg-current rounded transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block h-0.5 bg-current rounded transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      <div className={`md:hidden bg-white border-t border-slate-100 overflow-hidden transition-all duration-300 ${open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}
              className="text-slate-800 text-sm font-medium px-3 py-2.5 rounded-lg hover:bg-orange-50 hover:text-orange-500 transition-colors">
              {l.label}
            </a>
          ))}
          <div className="border-t border-slate-100 mt-2 pt-3 flex flex-col gap-2">
            <a href="tel:+15123020198"
              className="flex items-center gap-2 text-slate-700 text-sm font-semibold px-3 py-2.5 rounded-lg hover:bg-slate-50">
              <PhoneIcon /> (512) 302-0198
            </a>
            <a href="#contact" onClick={() => setOpen(false)}
              className="bg-orange-500 text-white text-sm font-semibold px-5 py-3 rounded-full text-center hover:bg-orange-600 transition-colors">
              Get a Free Quote
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

//MARQUEE TICKER 

function MarqueeTicker() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className="bg-orange-500 overflow-hidden py-2.5 relative z-30">
      <div className="flex gap-0 animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 text-white font-bold text-xs tracking-wider uppercase px-6">
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }
        .animate-marquee { animation: marquee 28s linear infinite; }
        .animate-marquee:hover { animation-play-state: paused; }
      `}</style>
    </div>
  )
}

//HERO

function Hero() {
  const [mounted, setMounted] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const typed = useTypewriter(TYPEWRITER_WORDS)

  useEffect(() => {
    setMounted(true)
    const onMouse = e => setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    window.addEventListener('mousemove', onMouse)
    return () => window.removeEventListener('mousemove', onMouse)
  }, [])

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950/80 to-slate-900 z-10" />
        <div className="w-full h-full bg-cover bg-center bg-[url('/images/hero-bg.png')] opacity-30" />
        {/* Noise texture overlay */}
        <div className="absolute inset-0 z-10 opacity-[0.04]"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundSize: '200px 200px' }} />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white to-transparent z-20" />
      </div>

      {/* Parallax orb */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-3xl z-10 pointer-events-none transition-transform duration-700 ease-out"
        style={mounted ? { transform: `translate(${mousePos.x * -40}px, calc(-50% + ${mousePos.y * 25}px))` } : {}} />
      <div className="absolute top-1/4 left-1/4 w-48 h-48 rounded-full bg-orange-500/5 blur-2xl z-10 pointer-events-none transition-transform duration-1000 ease-out hidden lg:block"
        style={mounted ? { transform: `translate(${mousePos.x * 20}px, ${mousePos.y * -15}px)` } : {}} />

      {/* Floating badges */}
      <div className={`absolute top-32 right-8 lg:right-24 z-20 hidden lg:block transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        style={{ transitionDelay: '800ms' }}>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 text-white shadow-xl">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span className="text-xs font-semibold">Available Now</span>
          </div>
          <div className="text-[10px] text-white/60 mt-0.5">Response in ~30 min</div>
        </div>
      </div>

      <div className={`absolute bottom-40 right-12 lg:right-32 z-20 hidden lg:block transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        style={{ transitionDelay: '1000ms' }}>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 text-white shadow-xl">
          <div className="flex gap-0.5 mb-1">{[...Array(5)].map((_,i)=><svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}</div>
          <div className="text-[10px] text-white/70 font-medium">5.0 · 200+ Reviews</div>
        </div>
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-36 pb-8 sm:pb-12">

        <div className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5 sm:px-4 mb-6 sm:mb-8 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
          <span className="text-white/90 text-[10px] sm:text-xs font-semibold tracking-wider uppercase">Available 24/7 · Austin, TX</span>
        </div>

        {/* SPLIT HEADLINE */}
        <div className="overflow-hidden mb-2">
          <h1 className={`font-black text-white leading-none transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{ transitionDelay: '100ms', fontSize: 'clamp(3.5rem, 10vw, 9rem)', letterSpacing: '-0.03em', lineHeight: 0.92 }}>
            FLOW
          </h1>
        </div>
        <div className="overflow-hidden mb-2">
          <h1 className={`font-black leading-none transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{ transitionDelay: '180ms', fontSize: 'clamp(3.5rem, 10vw, 9rem)', letterSpacing: '-0.03em', lineHeight: 0.92, WebkitTextStroke: '2px rgba(255,255,255,0.25)', color: 'transparent' }}>
            FIX
          </h1>
        </div>
        <div className="overflow-hidden mb-8 sm:mb-10">
          <p className={`text-orange-400 font-black tracking-widest uppercase text-sm sm:text-lg transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '300ms' }}>
            Expert{' '}
            <span className="text-white">{typed}<span className="opacity-50 animate-pulse">|</span></span>
            {' '}You Can Trust
          </p>
        </div>

        <p className={`text-white/65 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 sm:mb-10 max-w-xl transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '380ms' }}>
          From leaky faucets to full pipe replacements, FlowFix has been serving homeowners and businesses in Austin for over 15 years.
        </p>

        <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '480ms' }}>
          <a href="#contact"
            className="group flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-4 rounded-full text-sm sm:text-base transition-all shadow-2xl shadow-orange-500/40 hover:-translate-y-1 hover:shadow-orange-500/60">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            Get a Free Quote
            <span className="group-hover:translate-x-1 transition-transform"><ArrowRight /></span>
          </a>
          <a href="tel:+15123020198"
            className="group flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-bold px-7 py-4 rounded-full text-sm sm:text-base transition-all hover:bg-white/10">
            <span className="group-hover:rotate-12 transition-transform"><PhoneIcon /></span>
            (512) 302-0198
          </a>
        </div>
      </div>

      {/* Stats strip */}
      <div className={`relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        style={{ transitionDelay: '600ms' }}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-xl sm:rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10">
          {STATS.map(s => (
            <div key={s.label} className="flex flex-col items-center py-4 sm:py-5 px-2 bg-blue-950/40 hover:bg-blue-900/50 transition-colors cursor-default">
              <span className="font-black text-2xl sm:text-3xl text-white">
                <Counter target={s.value} suffix={s.suffix} />
              </span>
              <span className="text-white/60 text-[10px] sm:text-xs mt-0.5 text-center leading-tight">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-16 sm:h-20 bg-gradient-to-b from-transparent to-white relative z-20" />
    </section>
  )
}

//MARQUEE, SERVICE MODAL

function ServiceModal({ service, onClose }) {
  const details = SERVICE_DETAILS[service?.id] || {}
  useEffect(() => {
    if (!service) return
    const onKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [service, onClose])
  if (!service) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
      <div className="relative bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden z-10"
        style={{ animation: 'slideUp 0.3s cubic-bezier(0.32,0.72,0,1)' }}
        onClick={e => e.stopPropagation()}>
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-10 h-1 rounded-full bg-slate-200" />
        </div>
        <div className="relative h-44 bg-slate-100 overflow-hidden">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
          <div className="absolute bottom-4 left-5 text-white">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-xl bg-orange-500 flex items-center justify-center">{service.icon}</div>
              {service.tag && <span className="text-[10px] font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">{service.tag}</span>}
            </div>
            <h3 className="font-black text-xl">{service.title}</h3>
          </div>
          <button onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 flex items-center justify-center text-white transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-slate-500 text-sm leading-relaxed mb-4">{service.description}</p>
          <div className="flex gap-3 mb-4">
            <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 rounded-full px-3 py-1.5 text-xs font-semibold">
              <ClockIcon /> {details.time}
            </div>
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 rounded-full px-3 py-1.5 text-xs font-semibold">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              {details.price}
            </div>
          </div>
          <ul className="flex flex-col gap-2 mb-5">
            {(details.bullets || []).map(b => (
              <li key={b} className="flex items-center gap-2.5 text-sm text-slate-700">
                <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                {b}
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={onClose}
            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-full text-sm transition-all shadow-lg shadow-orange-400/30 hover:-translate-y-0.5 w-full">
            Request This Service <ArrowRight />
          </a>
        </div>
      </div>
      <style>{`@keyframes slideUp{from{transform:translateY(40px);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
    </div>
  )
}

//SERVICES

function useVisibleCount() {
  const [count, setCount] = useState(1)
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024)     setCount(3)
      else if (window.innerWidth >= 640) setCount(2)
      else                               setCount(1)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return count
}

function TiltServiceCard({ s, visible2, i, onOpen }) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      className={`flex-shrink-0 transition-all duration-500 cursor-pointer ${visible2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{
        transitionDelay: `${i * 60}ms`,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.2s ease, opacity 0.5s ease, translateY 0.5s ease',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { handleMouseLeave(); setHovered(false) }}
      onMouseEnter={() => setHovered(true)}
      onClick={() => onOpen(s)}
    >
      <div className={`bg-white rounded-2xl sm:rounded-3xl overflow-hidden border transition-all duration-300 h-full flex flex-col ${hovered ? 'border-orange-200 shadow-2xl shadow-orange-100/60' : 'border-slate-100 shadow-sm'}`}
        style={{ transformStyle: 'preserve-3d' }}>

        {/* Image */}
        <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-100 flex-shrink-0">
          <img src={s.image} alt={s.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${hovered ? 'scale-110' : 'scale-100'}`} />

          {/* Dark overlay on hover */}
          <div className={`absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-60'}`} />

          {/* Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${hovered ? 'bg-orange-500 text-white scale-110 rotate-3 shadow-2xl shadow-orange-500/50' : 'bg-white/80 text-blue-600'}`}>
              <div className="scale-150">{s.icon}</div>
            </div>
          </div>

          {s.tag && (
            <div className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full bg-red-500 text-white shadow-lg">
              {s.tag}
            </div>
          )}

          {/* Shine effect */}
          <div className={`absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}
            style={{ transform: 'translateZ(20px)' }} />
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 flex flex-col flex-1">
          <h3 className="font-black text-slate-900 text-base sm:text-lg mb-2">{s.title}</h3>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed flex-1">{s.description}</p>
          <div className="mt-4 flex items-center justify-between">
            <a href="#contact" onClick={e => e.stopPropagation()}
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${hovered ? 'text-orange-500 gap-2.5' : 'text-blue-600'}`}>
              Request Service <ArrowRight />
            </a>
            <button type="button" onClick={e => { e.stopPropagation(); onOpen(s) }}
              className="text-[10px] text-slate-400 hover:text-orange-500 font-medium transition-colors underline underline-offset-2">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ServicesCarousel() {
  const [active, setActive]   = useState(0)
  const [dragDelta, setDragDelta] = useState(0)
  const [modalService, setModalService] = useState(null)
  const visible   = useVisibleCount()
  const maxIndex  = SERVICES.length - visible
  const startX    = useRef(null)
  const isDragging = useRef(false)
  const clamp = useCallback(v => Math.max(0, Math.min(v, maxIndex)), [maxIndex])
  const prev = () => setActive(a => clamp(a - 1))
  const next = () => setActive(a => clamp(a + 1))

  const [sectionRef, visible2] = useReveal(0.1)

  return (
    <section id="services" ref={sectionRef} className="py-14 sm:py-20 lg:py-28 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className={`flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-12 transition-all duration-700 ${visible2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="font-black text-slate-900 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl leading-tight">Our Services</h2>
          </div>
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button onClick={prev} disabled={active === 0}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={next} disabled={active >= maxIndex}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>

        <div className="overflow-hidden cursor-grab active:cursor-grabbing"
          onTouchStart={e => { startX.current = e.touches[0].clientX }}
          onTouchMove={e => { if (startX.current !== null) setDragDelta(e.touches[0].clientX - startX.current) }}
          onTouchEnd={e => {
            const diff = (startX.current ?? 0) - e.changedTouches[0].clientX
            if (Math.abs(diff) > 40) diff > 0 ? next() : prev()
            startX.current = null; setDragDelta(0)
          }}
          onMouseDown={e => { startX.current = e.clientX; isDragging.current = false }}
          onMouseMove={e => { if (startX.current !== null) { isDragging.current = true; setDragDelta(e.clientX - startX.current) } }}
          onMouseUp={e => {
            if (isDragging.current) {
              const diff = (startX.current ?? 0) - e.clientX
              if (Math.abs(diff) > 40) diff > 0 ? next() : prev()
            }
            startX.current = null; isDragging.current = false; setDragDelta(0)
          }}
          onMouseLeave={() => { startX.current = null; isDragging.current = false; setDragDelta(0) }}>

          <div className="flex gap-4 sm:gap-6 select-none"
            style={{ transform: `translateX(calc(-${active * (100 / visible)}% - ${active * 24 / visible}px + ${dragDelta * 0.3}px))`, transition: 'transform 0.5s cubic-bezier(0.32,0.72,0,1)' }}>
            {SERVICES.map((s, i) => (
              <div key={s.id} style={{ width: `calc(${100 / visible}% - ${24 * (visible - 1) / visible}px)`, flexShrink: 0 }}>
                <TiltServiceCard s={s} visible2={visible2} i={i} onOpen={setModalService} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <ServiceModal service={modalService} onClose={() => setModalService(null)} />
    </section>
  )
}

//WHY FLOWFIX SECTION

const WHY_ITEMS = [
  { num: '01', title: 'Fast Response', body: 'We dispatch within 30 minutes for any emergency — day or night, rain or shine.' },
  { num: '02', title: 'Honest Pricing', body: 'Flat-rate quotes with zero hidden fees. You approve everything before we start.' },
  { num: '03', title: 'Certified Crew', body: 'Every technician is state-licensed, background-checked, and continuously trained.' },
  { num: '04', title: 'Guaranteed Work', body: '100% satisfaction guaranteed. If it\'s not right, we come back and fix it — free.' },
]

function WhyFlowFix() {
  const [sectionRef, sectionVisible] = useReveal(0.1)

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-20 sm:py-28 lg:py-36 bg-slate-950">
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundSize: '200px 200px' }} />

      {/* Background pipe grid lines */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 sm:mb-20 transition-all duration-700 ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <SectionLabel light>Why Choose Us</SectionLabel>
            <h2 className="font-black text-white leading-none"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)', letterSpacing: '-0.03em' }}>
              THE FLOWFIX<br />
              <span style={{ WebkitTextStroke: '2px rgba(255,255,255,0.25)', color: 'transparent' }}>DIFFERENCE</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-sm leading-relaxed lg:text-right">
            We&apos;ve been Austin&apos;s most trusted plumber for 15 years. Here&apos;s what sets us apart from the rest.
          </p>
        </div>

        {/* Items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-800/60 rounded-2xl overflow-hidden">
          {WHY_ITEMS.map((item, i) => (
            <div key={item.num}
              className={`group relative bg-slate-950 p-7 sm:p-8 hover:bg-slate-900 transition-all duration-500 ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 100}ms` }}>

              {/* Hover accent line top */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="font-black text-4xl sm:text-5xl mb-5 select-none"
                style={{ WebkitTextStroke: '1.5px rgba(249,115,22,0.4)', color: 'transparent', letterSpacing: '-0.03em' }}>
                {item.num}
              </div>
              <h3 className="font-black text-white text-lg sm:text-xl mb-3 group-hover:text-orange-400 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-400 transition-colors duration-300">
                {item.body}
              </p>

              {/* Corner dot */}
              <div className="absolute bottom-5 right-5 w-2 h-2 rounded-full bg-slate-800 group-hover:bg-orange-500 transition-colors duration-500" />
            </div>
          ))}
        </div>

        {/* Bottom CTA bar */}
        <div className={`mt-12 sm:mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 border border-slate-800 rounded-2xl px-7 py-6 bg-slate-900/50 transition-all duration-700 ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '500ms' }}>
          <div className="text-center sm:text-left">
            <p className="text-white font-black text-lg sm:text-xl mb-1">Ready to get started?</p>
            <p className="text-slate-400 text-sm">Get your free quote today — no obligation, no pressure.</p>
          </div>
          <div className="flex gap-3">
            <a href="#contact"
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-full text-sm transition-all hover:-translate-y-0.5 shadow-lg shadow-orange-500/30 whitespace-nowrap">
              Book Now <ArrowRight />
            </a>
            <a href="tel:+15123020198"
              className="flex items-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-full text-sm transition-all whitespace-nowrap">
              <PhoneIcon /> Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

//ABOUT

function About() {
  const [imgRef, imgVisible] = useReveal(0.2)
  const [textRef, textVisible] = useReveal(0.2)

  return (
    <section id="about" className="py-14 sm:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          <div ref={imgRef} className={`relative transition-all duration-800 ${imgVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-blue-100 to-blue-300 relative">
              <div className="absolute inset-0 bg-cover bg-center bg-[url('/images/team.png')]" />
            </div>

            <div className={`absolute -bottom-4 sm:-bottom-6 right-3 sm:-right-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-2xl shadow-orange-500/30 text-white transition-all duration-1000 ${imgVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: '300ms' }}>
              <div className="font-black text-3xl sm:text-4xl">15+</div>
              <div className="text-orange-100 text-[10px] sm:text-xs mt-0.5 leading-snug">Years Serving<br/>Austin, TX</div>
            </div>

            <div className="absolute -top-4 -left-4 w-20 h-20 opacity-20 hidden sm:block"
              style={{ backgroundImage: 'radial-gradient(circle, #1a7fe8 1.5px, transparent 1.5px)', backgroundSize: '10px 10px' }} />

            <div className={`absolute -top-3 right-8 sm:right-12 bg-white rounded-xl sm:rounded-2xl px-3 py-2.5 shadow-xl border border-slate-100 transition-all duration-1000 ${imgVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
              style={{ transitionDelay: '500ms' }}>
              <div className="flex gap-0.5 mb-1">{[...Array(5)].map((_,i)=><svg key={i} className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}</div>
              <div className="text-[9px] text-slate-500 font-semibold">5.0 Rated Service</div>
            </div>
          </div>

          <div ref={textRef} className={`pt-8 sm:pt-4 lg:pt-0 transition-all duration-800 ${textVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <SectionLabel>About FlowFix</SectionLabel>
            <h2 className="font-black text-slate-900 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl leading-tight mb-4 sm:mb-6">
              Austin&apos;s Trusted Family Plumbers Since 2010
            </h2>
            <p className="text-slate-500 text-sm sm:text-base lg:text-lg leading-relaxed mb-3 sm:mb-4">
              Founded in 2010, FlowFix Plumbing is a family-owned business based in Austin, TX. Our team of licensed plumbers is committed to honest pricing, quality workmanship, and customer satisfaction.
            </p>
            <p className="text-slate-500 text-sm sm:text-base lg:text-lg leading-relaxed mb-7 sm:mb-10">
              We handle residential and commercial jobs of all sizes — from a single dripping faucet to full-building re-pipes. When you call FlowFix, you get a neighbor, not a corporation.
            </p>

            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-7 sm:mb-10">
              {[['🛡️','Licensed & Insured'],['🏠','Family Owned'],['⭐','15+ Years Experience'],['✅','Satisfaction Guaranteed']].map(([icon, label], i) => (
                <div key={label}
                  className={`flex items-center gap-2 sm:gap-3 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 hover:border-orange-200 hover:bg-orange-50 transition-all duration-200 cursor-default transition-all duration-700 ${textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="text-lg sm:text-xl">{icon}</span>
                  <span className="text-slate-800 text-xs sm:text-sm font-semibold leading-tight">{label}</span>
                </div>
              ))}
            </div>

            <a href="#contact"
              className="group inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 sm:px-7 sm:py-3.5 rounded-full transition-all shadow-lg shadow-orange-400/30 hover:-translate-y-0.5 hover:shadow-orange-400/50 text-sm sm:text-base">
              Get in Touch
              <span className="group-hover:translate-x-1 transition-transform"><ArrowRight /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

//REVIEWS

function Reviews() {
  const [sectionRef, sectionVisible] = useReveal(0.1)
  const [current, setCurrent] = useState(0)
  const [paused,  setPaused]  = useState(false)
  const total = REVIEWS.length

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setCurrent(c => (c + 1) % total), 3500)
    return () => clearInterval(t)
  }, [paused, total])

  return (
    <section id="reviews" ref={sectionRef} className="py-14 sm:py-20 lg:py-28 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-10 sm:mb-14 transition-all duration-700 ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <SectionLabel>Customer Reviews</SectionLabel>
          <h2 className="font-black text-slate-900 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl leading-tight mb-3 sm:mb-4">
            What Our Customers Say
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto">
            Don&apos;t just take our word for it — hear from Austin homeowners who trust us.
          </p>
          <div className="inline-flex items-center gap-2 sm:gap-3 mt-5 sm:mt-6 bg-white border border-slate-100 rounded-full px-4 py-2 sm:px-6 sm:py-3 shadow-sm">
            <Stars />
            <span className="font-black text-slate-900 text-base sm:text-lg">5.0</span>
            <span className="text-slate-400 text-xs sm:text-sm">· 200+ reviews</span>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {REVIEWS.map((r, i) => (
            <div key={r.name}
              className={`group bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-100 flex flex-col gap-3 sm:gap-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-orange-100 cursor-default ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              <svg className="w-8 h-8 text-slate-100 group-hover:text-orange-100 transition-colors flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>
              <Stars />
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed flex-1 italic">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-2 sm:gap-3 pt-2 border-t border-slate-100 group-hover:border-orange-100 transition-colors">
                <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full ${r.color} flex items-center justify-center text-white text-[10px] sm:text-xs font-bold flex-shrink-0`}>{r.initials}</div>
                <div>
                  <div className="font-semibold text-slate-900 text-xs sm:text-sm">{r.name}</div>
                  <div className="text-slate-400 text-[10px] sm:text-xs">{r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="sm:hidden"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}  onTouchEnd={() => setTimeout(() => setPaused(false), 3000)}>
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}>
              {REVIEWS.map(r => (
                <div key={r.name} className="min-w-full px-1">
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col gap-3">
                    <svg className="w-8 h-8 text-slate-100 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                    <Stars />
                    <p className="text-slate-600 text-sm leading-relaxed italic">&ldquo;{r.text}&rdquo;</p>
                    <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                      <div className={`w-9 h-9 rounded-full ${r.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>{r.initials}</div>
                      <div>
                        <div className="font-semibold text-slate-900 text-sm">{r.name}</div>
                        <div className="text-slate-400 text-xs">{r.location}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-5">
            {REVIEWS.map((_, idx) => (
              <button key={idx} onClick={() => { setCurrent(idx); setPaused(true); setTimeout(() => setPaused(false), 4000) }}
                className={`rounded-full transition-all duration-300 ${idx === current ? 'w-6 h-2 bg-orange-500' : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

//CONTACT

function Contact() {
  const [form, setForm] = useState({ name:'', phone:'', email:'', service:'', message:'' })
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [focused, setFocused] = useState('')
  const [formStep, setFormStep] = useState(1)
  const set = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await emailjs.send(
        "service_ci53h1f",
        "template_6fao6bs",
        { from_name: form.name, from_email: form.email, phone: form.phone, service: form.service, message: form.message },
        "N4KnnXr5z0Hxj8y80"
      )
      setSent(true)
    } catch (err) {
      console.error('EmailJS error:', err)
      setError('Something went wrong. Please try again or call us directly.')
    } finally {
      setLoading(false)
    }
  }

  const [sectionRef, sectionVisible] = useReveal(0.1)
  const inputCls = name => `w-full bg-white border-2 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all duration-200 ${focused === name ? 'border-orange-400 ring-4 ring-orange-100' : 'border-slate-200 hover:border-slate-300'}`
  const labelCls = "block text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1 sm:mb-1.5"

  return (
    <section id="contact" ref={sectionRef} className="py-14 sm:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-10 sm:mb-14 transition-all duration-700 ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <SectionLabel>Get In Touch</SectionLabel>
          <h2 className="font-black text-slate-900 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl leading-tight mb-3 sm:mb-4">Contact Us</h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-lg mx-auto">Need a quote or have a plumbing emergency? We&apos;ll respond within the hour.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-16">

          <div className={`lg:col-span-2 flex flex-col gap-3 sm:gap-4 transition-all duration-700 ${sectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`} style={{ transitionDelay: '150ms' }}>
            {CONTACT_INFO.map((c) => (
              <a key={c.label} href={c.href ?? undefined}
                className={`group flex items-start gap-3 sm:gap-4 bg-slate-50 border border-slate-100 rounded-xl sm:rounded-2xl p-4 sm:p-5 transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-orange-100 hover:bg-orange-50/30 ${!c.href ? 'cursor-default' : 'cursor-pointer'}`}>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-blue-100 group-hover:bg-orange-100 flex items-center justify-center text-blue-600 group-hover:text-orange-600 flex-shrink-0 transition-all duration-200">{c.icon}</div>
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-widest mb-0.5">{c.label}</div>
                  <p className="text-slate-800 font-medium text-xs sm:text-sm break-all">{c.value}</p>
                </div>
              </a>
            ))}

            <div className="mt-1 bg-gradient-to-br from-blue-300 to-blue-400 rounded-xl sm:rounded-2xl p-5 sm:p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-8 translate-x-8" />
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-6 -translate-x-6" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <div className="font-black text-lg sm:text-xl">Plumbing Emergency?</div>
                </div>
                <p className="text-white text-xs sm:text-sm mb-3 sm:mb-4">We&apos;re available around the clock.</p>
                <a href="tel:+15123020198"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-xs sm:text-sm transition-all hover:-translate-y-0.5 shadow-lg shadow-orange-500/30">
                  <PhoneIcon /> Call Now: (512) 302-0198
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className={`lg:col-span-3 bg-slate-50 border border-slate-100 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 transition-all duration-700 ${sectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`} style={{ transitionDelay: '300ms' }}>
            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center gap-3 sm:gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-100 flex items-center justify-center animate-bounce">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                </div>
                <h3 className="font-black text-xl sm:text-2xl text-slate-900">Message Sent!</h3>
                <p className="text-slate-500 max-w-sm text-xs sm:text-sm">Thanks for reaching out. We&apos;ll get back to you within the hour.</p>
                <button onClick={() => { setSent(false); setError(''); setFormStep(1); setForm({ name:'', phone:'', email:'', service:'', message:'' }) }}
                  className="mt-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 sm:px-7 sm:py-3 rounded-full transition-all text-sm hover:-translate-y-0.5">
                  Send Another
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  {[1, 2].map(num => (
                    <div key={num} className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${formStep >= num ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-400'}`}>{num}</div>
                      {num < 2 && <div className={`h-0.5 w-8 rounded-full transition-all duration-500 ${formStep > 1 ? 'bg-orange-400' : 'bg-slate-200'}`} />}
                    </div>
                  ))}
                  <span className="text-xs text-slate-400 ml-1">{formStep === 1 ? 'Select a service' : 'Your details'}</span>
                </div>

                {formStep === 1 ? (
                  <div className="flex flex-col gap-4">
                    <p className="text-sm text-slate-500">What can we help you with?</p>
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                      {SERVICES.map(svc => (
                        <button key={svc.id} type="button"
                          onClick={() => { setForm(f => ({ ...f, service: svc.title })); setFormStep(2) }}
                          className={`flex items-center gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-xl border-2 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group ${form.service === svc.title ? 'border-orange-400 bg-orange-50' : 'border-slate-100 bg-white hover:border-orange-200 hover:bg-orange-50/50'}`}>
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${form.service === svc.title ? 'bg-orange-500 text-white' : 'bg-slate-100 text-blue-600 group-hover:bg-orange-100 group-hover:text-orange-600'}`}>
                            {svc.icon}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800 text-xs sm:text-sm leading-tight">{svc.title}</div>
                            {svc.tag && <span className="text-[9px] bg-red-100 text-red-600 font-bold px-1.5 py-0.5 rounded-full">{svc.tag}</span>}
                          </div>
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-400 text-center mt-1">Click a service to continue →</p>
                  </div>
                ) : (
                  <form onSubmit={submit} className="flex flex-col gap-4 sm:gap-5">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => setFormStep(1)}
                        className="text-slate-400 hover:text-orange-500 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
                      </button>
                      <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-3 py-1">
                        <div className="w-2 h-2 rounded-full bg-orange-400" />
                        <span className="text-xs font-semibold text-orange-700">{form.service}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className={labelCls}>Name *</label>
                        <input name="name" type="text" required value={form.name} onChange={set}
                          onFocus={() => setFocused('name')} onBlur={() => setFocused('')}
                          placeholder="John Smith" className={inputCls('name')} />
                      </div>
                      <div>
                        <label className={labelCls}>Phone</label>
                        <input name="phone" type="tel" value={form.phone} onChange={set}
                          onFocus={() => setFocused('phone')} onBlur={() => setFocused('')}
                          placeholder="(512) 000-0000" className={inputCls('phone')} />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Email *</label>
                      <input name="email" type="email" required value={form.email} onChange={set}
                        onFocus={() => setFocused('email')} onBlur={() => setFocused('')}
                        placeholder="john@email.com" className={inputCls('email')} />
                    </div>
                    <div>
                      <label className={labelCls}>Message</label>
                      <textarea name="message" rows={3} value={form.message} onChange={set}
                        onFocus={() => setFocused('message')} onBlur={() => setFocused('')}
                        placeholder="Describe the issue..." className={inputCls('message') + ' resize-none'} />
                    </div>
                    <div className="flex gap-1.5 items-center">
                      {['name','email','message'].map(f => (
                        <div key={f} className={`h-1 rounded-full flex-1 transition-all duration-300 ${form[f] ? 'bg-emerald-400' : 'bg-slate-200'}`} />
                      ))}
                      <span className="text-[10px] text-slate-400 ml-1 whitespace-nowrap">
                        {[form.name, form.email, form.message].filter(Boolean).length}/3 filled
                      </span>
                    </div>
                    {error && (
                      <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</p>
                    )}
                    <button type="submit" disabled={loading}
                      className="group flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base transition-all shadow-lg hover:-translate-y-0.5 hover:shadow-orange-400/40 w-full">
                      {loading ? (
                        <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                      ) : (
                        <>Send Message <span className="group-hover:translate-x-1 transition-transform ml-1"><ArrowRight /></span></>
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

//FOOTER

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-white text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-white/80 animate-pulse" />
            Plumbing emergency? We&apos;re available 24/7
          </div>
          <a href="tel:+15123020198"
            className="font-black text-lg text-white hover:text-orange-100 transition-colors flex items-center gap-2">
            <PhoneIcon /> (512) 302-0198
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <div className="col-span-2 lg:col-span-2">
            <a href="#" className="inline-block mb-3">
              <img src="/images/flowfix.png" alt="FlowFix Plumbing" className="h-10 sm:h-12 w-auto brightness-0 invert" />
            </a>
            <p className="text-xs sm:text-sm leading-relaxed max-w-xs mb-4 sm:mb-6">
              Austin&apos;s trusted family plumber since 2010. Licensed, insured, and available 24/7 for emergencies.
            </p>
            <a href="tel:+15123020198"
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
              <PhoneIcon /> (512) 302-0198
            </a>
          </div>
          {[
            { heading: 'Services', links: [
              { label: 'Leak Repair',       href: '#services' },
              { label: 'Bathroom Plumbing', href: '#services' },
              { label: 'Water Heater',      href: '#services' },
              { label: 'Pipe Replacement',  href: '#services' },
              { label: 'Drain Cleaning',    href: '#services' },
              { label: 'Emergency Service', href: '#contact'  },
            ]},
            { heading: 'Company', links: [
              { label: 'About Us',     href: '#about'   },
              { label: 'Reviews',      href: '#reviews' },
              { label: 'Contact',      href: '#contact' },
              { label: 'Service Area', href: '#contact' },
            ]},
          ].map(({ heading, links }) => (
            <div key={heading}>
              <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-3 sm:mb-4">{heading}</h4>
              <ul className="flex flex-col gap-2 sm:gap-2.5">
                {links.map(l => (
                  <li key={l.label}>
                    <a href={l.href} className="group text-xs sm:text-sm hover:text-orange-400 transition-colors flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-orange-400 transition-colors flex-shrink-0" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-800 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] sm:text-xs">
          <p>© {new Date().getFullYear()} FlowFix Plumbing. All rights reserved.</p>
          <div className="flex gap-4 sm:gap-5">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

//PAGE UTILITIES

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
      className={`fixed bottom-20 right-5 z-40 w-11 h-11 rounded-full bg-slate-800 hover:bg-slate-700 text-white shadow-xl flex items-center justify-center transition-all duration-300 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7"/></svg>
    </button>
  )
}

function FloatingCallPill() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <a href="tel:+15123020198"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold px-5 py-3 rounded-full shadow-2xl shadow-blue-700/40 transition-all duration-300 sm:hidden ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'}`}>
      <PhoneIcon /> Call Now · (512) 302-0198
    </a>
  )
}

export default function Page() {
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeTicker />
        <ServicesCarousel />
        <WhyFlowFix />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <FloatingCallPill />
    </>
  )
}