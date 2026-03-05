'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Phone, 
  Menu, 
  X, 
  ShieldCheck, 
  Clock, 
  Award, 
  Wrench, 
  Droplet, 
  Search, 
  Home, 
  ArrowRight, 
  MapPin, 
  CheckCircle2,
  Mail,
  MessageCircle
} from 'lucide-react';
import { HeroBackground } from './remotion/HeroBackground';

const Player = dynamic(() => import('@remotion/player').then(m => m.Player), { ssr: false });

gsap.registerPlugin(useGSAP, ScrollTrigger);

// --- Content Data ---
const SERVICES = [
  {
    id: '01',
    title: 'Geyser Installations & Repairs',
    desc: 'Expert diagnosis and replacement of burst or faulty geysers. Ensuring optimal water pressure and energy efficiency for your home.',
    icon: Droplet,
    img: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: '02',
    title: 'Advanced Leak Detection',
    desc: 'Non-invasive acoustic and thermal imaging technology to pinpoint hidden leaks behind walls or under slabs before major damage occurs.',
    icon: Search,
    img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: '03',
    title: 'Blocked Drains & Camera Inspections',
    desc: 'High-pressure jetting and CCTV drain surveys to identify root intrusions, collapsed pipes, and clear stubborn blockages permanently.',
    icon: Wrench,
    img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: '04',
    title: 'Bathroom & Kitchen Renovations',
    desc: 'Premium plumbing rough-ins and fixture installations for high-end renovations. Collaborating seamlessly with architects and builders.',
    icon: Home,
    img: 'https://images.unsplash.com/photo-1607472586893-edb57cb31328?w=1200&auto=format&fit=crop&q=80'
  }
];

const REVIEWS = [
  {
    name: "Pieter van der Merwe",
    area: "Durbanville",
    text: "DJV Plumbing is a breath of fresh air. They arrived exactly when they said they would, diagnosed the hidden leak in our foundation within 20 minutes, and left the site spotless. True professionals."
  },
  {
    name: "Sipho Ndlovu",
    area: "Rondebosch",
    text: "Had a geyser burst at 2 AM on a Sunday. Their emergency team was here in under an hour. Transparent pricing, no hidden fees, and exceptional workmanship. Highly recommended for any homeowner."
  },
  {
    name: "Sarah Jenkins",
    area: "Camps Bay",
    text: "We used DJV for a full master bathroom renovation. Their attention to detail with the high-end fixtures and complex pipe routing was incredible. It's rare to find tradesmen this meticulous."
  }
];

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [activeReview, setActiveReview] = useState(0);

  // --- GSAP Animations ---
  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // 1. Hero Entrance Timeline
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl.from('.hero-badge', { opacity: 0, y: 20, duration: 0.6, delay: 0.2 })
          .from('.hero-title-line', { opacity: 0, y: 60, stagger: 0.15, duration: 1, clipPath: 'inset(100% 0 0 0)' }, '-=0.4')
          .from('.hero-sub', { opacity: 0, y: 30, duration: 0.8 }, '-=0.6')
          .from('.hero-cta-group', { opacity: 0, y: 20, duration: 0.6 }, '-=0.6')
          .from('.hero-image-wrapper', { opacity: 0, scale: 0.95, duration: 1.2, ease: 'power2.out' }, '-=1');

    // Parallax on Hero Image
    gsap.to('.hero-image', {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

    // 2. Fade-in Section Headings
    gsap.utils.toArray('.section-heading').forEach((heading: any) => {
      gsap.from(heading, {
        opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: heading, start: 'top 85%', toggleActions: 'play none none reverse' }
      });
    });

    // 3. Trust Bar Stagger
    gsap.from('.trust-item', {
      opacity: 0, y: 20, stagger: 0.1, duration: 0.6, ease: 'power2.out',
      scrollTrigger: { trigger: '.trust-bar', start: 'top 90%' }
    });

    // 4. About Section Slide-in
    gsap.from('.about-left', {
      opacity: 0, x: -60, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '#about', start: 'top 75%' }
    });
    gsap.from('.about-right', {
      opacity: 0, x: 60, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '#about', start: 'top 75%' }
    });

    // 5. Services Stagger
    ScrollTrigger.batch('.service-item', {
      onEnter: (elements) => gsap.from(elements, { opacity: 0, x: -30, stagger: 0.1, duration: 0.6, ease: 'power2.out', overwrite: true }),
      start: 'top 80%',
    });

    // 6. How We Work Timeline Draw
    gsap.from('.timeline-line-glow', {
      scaleY: 0, transformOrigin: 'top center', duration: 1.5, ease: 'none',
      scrollTrigger: { trigger: '.timeline-container', start: 'top 60%', end: 'bottom 60%', scrub: 1 }
    });
    gsap.from('.timeline-step', {
      opacity: 0, x: 40, stagger: 0.3, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: '.timeline-container', start: 'top 70%' }
    });

    // 7. Emergency Breakout Scale
    gsap.from('.emergency-content', {
      opacity: 0, scale: 0.9, duration: 1, ease: 'back.out(1.2)',
      scrollTrigger: { trigger: '#emergency', start: 'top 80%' }
    });

    // 8. Coverage List
    gsap.from('.coverage-item', {
      opacity: 0, y: 15, stagger: 0.05, duration: 0.5,
      scrollTrigger: { trigger: '.coverage-list', start: 'top 85%' }
    });

  }, { scope: containerRef });

  // Auto-play reviews
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="relative bg-navy-800 text-slate-200 min-h-screen selection:bg-cyan selection:text-navy-900 overflow-hidden">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-navy-900/90 backdrop-blur-md border-b border-navy-600/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-cyan text-navy-900 flex items-center justify-center font-oswald font-bold text-xl rounded-sm group-hover:bg-white transition-colors">
              DJV
            </div>
            <span className="font-oswald font-bold text-xl tracking-wide text-white">PLUMBING</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-semibold tracking-wide hover:text-cyan transition-colors">ABOUT</a>
            <a href="#services" className="text-sm font-semibold tracking-wide hover:text-cyan transition-colors">SERVICES</a>
            <a href="#process" className="text-sm font-semibold tracking-wide hover:text-cyan transition-colors">PROCESS</a>
            <a href="#contact" className="text-sm font-semibold tracking-wide hover:text-cyan transition-colors">CONTACT</a>
            <a href="tel:+27716092729" className="flex items-center gap-2 bg-navy-700 border border-navy-600 px-5 py-2.5 rounded hover:border-cyan hover:text-cyan transition-all">
              <Phone className="w-4 h-4" />
              <span className="font-bold">071 609 2729</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-navy-900 border-b border-navy-600 flex flex-col px-6 py-4 gap-4 shadow-xl">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="py-2 font-oswald text-lg tracking-wide border-b border-navy-700">ABOUT</a>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="py-2 font-oswald text-lg tracking-wide border-b border-navy-700">SERVICES</a>
            <a href="#process" onClick={() => setIsMobileMenuOpen(false)} className="py-2 font-oswald text-lg tracking-wide border-b border-navy-700">PROCESS</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="py-2 font-oswald text-lg tracking-wide border-b border-navy-700">CONTACT</a>
            <a href="tel:+27716092729" className="flex items-center justify-center gap-2 bg-cyan text-navy-900 py-3 mt-2 rounded font-bold">
              <Phone className="w-5 h-5" />
              CALL NOW
            </a>
          </div>
        )}
      </nav>

      {/* --- 1. HERO SECTION --- */}
      <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-32 min-h-[90vh] flex items-center overflow-hidden">
        
        {/* Remotion Animated Background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <Player 
            component={HeroBackground} 
            durationInFrames={300} 
            compositionWidth={1920} 
            compositionHeight={1080}
            fps={30} 
            autoPlay 
            loop 
            controls={false} 
            initiallyMuted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start pt-10">
            <div className="hero-badge inline-flex items-center gap-2 px-3 py-1 bg-navy-700/80 backdrop-blur border border-navy-600 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest text-cyan uppercase">24/7 Emergency Service</span>
            </div>
            
            <h1 className="font-oswald text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] text-white uppercase mb-6">
              <div className="hero-title-line overflow-hidden"><span className="block">Cape Town's</span></div>
              <div className="hero-title-line overflow-hidden"><span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan to-blue-400">Precision</span></div>
              <div className="hero-title-line overflow-hidden"><span className="block">Plumbing Experts.</span></div>
            </h1>
            
            <p className="hero-sub text-slate-300 text-lg md:text-xl max-w-xl mb-10 font-light leading-relaxed">
              From burst geysers to premium bathroom renovations. Engineered solutions delivered by licensed professionals. Fast, clean, and reliable.
            </p>
            
            <div className="hero-cta-group flex flex-wrap items-center gap-4">
              <a href="tel:+27716092729" className="group relative inline-flex items-center justify-center gap-3 bg-cyan text-navy-900 px-8 py-4 font-bold text-lg overflow-hidden transition-transform hover:scale-105">
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                <Phone className="w-5 h-5 relative z-10" />
                <span className="relative z-10 font-oswald tracking-wide">CALL NOW</span>
              </a>
              <a href="https://wa.me/27716092729" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-navy-900/50 backdrop-blur text-white border border-navy-600 hover:border-cyan hover:text-cyan px-8 py-4 font-bold text-lg transition-all">
                <MessageCircle className="w-5 h-5" />
                <span className="font-oswald tracking-wide">WHATSAPP US</span>
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5 relative hero-image-wrapper hidden md:block">
            {/* Decorative background shape */}
            <div className="absolute -inset-4 bg-navy-700 border border-navy-600 transform rotate-3 rounded-lg -z-10"></div>
            <div className="absolute -inset-8 bg-cyan/5 border border-cyan/20 transform -rotate-2 rounded-lg -z-20"></div>
            
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg shadow-2xl shadow-black/50 border border-navy-600/50">
              <Image 
                src="https://images.unsplash.com/photo-1607472586893-edb57cb31328?w=1200&auto=format&fit=crop&q=80" 
                alt="Professional Plumber at Work"
                fill
                className="hero-image object-cover will-change-transform"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. TRUST & CERTIFICATION BAR --- */}
      <section className="trust-bar bg-navy-900 border-y border-navy-600 relative z-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-x-0 md:divide-x divide-navy-700">
            {[
              { icon: ShieldCheck, text: "PIRB Registered" },
              { icon: Clock, text: "24/7 Rapid Response" },
              { icon: Award, text: "100% Guaranteed" },
              { icon: CheckCircle2, text: "Fully Insured" }
            ].map((item, i) => (
              <div key={i} className="trust-item flex flex-col items-center justify-center text-center px-4">
                <item.icon className="w-8 h-8 text-cyan mb-3 opacity-80" strokeWidth={1.5} />
                <span className="font-oswald tracking-wide text-sm md:text-base text-slate-200 uppercase">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 3. ABOUT DJV PLUMBING --- */}
      <section id="about" className="py-24 md:py-32 relative">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-blueprint opacity-10 pointer-events-none mask-image-gradient-l"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Images (Editorial Style) */}
          <div className="about-left relative h-[400px] md:h-[500px] w-full">
            <div className="absolute top-0 left-0 w-[65%] h-[75%] overflow-hidden rounded-sm border border-navy-600 z-10 shadow-xl">
              <Image 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&auto=format&fit=crop&q=80" 
                alt="Plumbing Infrastructure"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[55%] h-[60%] overflow-hidden rounded-sm border-4 border-navy-800 z-20 shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&auto=format&fit=crop&q=80" 
                alt="Precision Measurement"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Technical accents */}
            <div className="absolute top-10 -left-6 w-12 h-[1px] bg-cyan z-30"></div>
            <div className="absolute bottom-20 -right-6 w-[1px] h-12 bg-cyan z-30"></div>
          </div>

          {/* Right: Text */}
          <div className="about-right">
            <div className="section-heading mb-8">
              <span className="text-cyan font-bold tracking-widest text-sm uppercase mb-2 block">// Our Standard</span>
              <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase">Not Just Handymen.<br/>Engineered Solutions.</h2>
            </div>
            
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
              <p>
                At DJV Plumbing, we bridge the gap between technical engineering and everyday home maintenance. Based in Cape Town, we understand the unique challenges of local infrastructure—from high-pressure mountain zones to the delicate plumbing of heritage homes.
              </p>
              <p>
                We don't do temporary patches. We utilize advanced diagnostics, premium materials, and rigorous protocols to ensure every repair or installation outlasts expectations. 
              </p>
              <div className="border-l-2 border-cyan pl-6 py-2 my-8 bg-navy-700/30">
                <p className="text-white font-oswald text-xl tracking-wide italic">
                  "We treat your property with respect, leaving your home cleaner than we found it. Precision is our baseline."
                </p>
              </div>
            </div>
            
            <div className="mt-10">
              <a href="#contact" className="inline-flex items-center gap-2 text-cyan font-bold hover:text-white transition-colors group">
                <span className="border-b border-cyan group-hover:border-white transition-colors pb-1">Discuss Your Project</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* --- 4. CORE SERVICES SHOWCASE --- */}
      <section id="services" className="py-24 md:py-32 bg-navy-900 border-y border-navy-700 relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="section-heading mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-cyan font-bold tracking-widest text-sm uppercase mb-2 block">// Core Capabilities</span>
              <h2 className="font-oswald text-4xl md:text-6xl font-bold text-white uppercase">Technical Expertise</h2>
            </div>
            <p className="text-slate-400 max-w-md text-sm md:text-base">
              Comprehensive plumbing services delivered with uncompromising quality. Hover to explore our specialized divisions.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 min-h-[500px]">
            
            {/* Interactive List */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              {SERVICES.map((service, index) => (
                <div 
                  key={service.id}
                  className={`service-item group cursor-pointer border-b border-navy-700 py-6 transition-all duration-300 ${activeService === index ? 'pl-6 border-cyan' : 'hover:pl-4 hover:border-slate-500'}`}
                  onMouseEnter={() => setActiveService(index)}
                  onClick={() => setActiveService(index)}
                >
                  <div className="flex items-center gap-4 mb-2">
                    <span className={`font-oswald text-sm ${activeService === index ? 'text-cyan' : 'text-slate-500'}`}>{service.id}</span>
                    <h3 className={`font-oswald text-xl md:text-2xl uppercase tracking-wide transition-colors ${activeService === index ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                      {service.title}
                    </h3>
                  </div>
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeService === index ? 'max-h-40 opacity-100 mt-3' : 'max-h-0 opacity-0'}`}>
                    <p className="text-slate-400 text-sm leading-relaxed pl-8 border-l border-navy-600 ml-2">
                      {service.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Image Display */}
            <div className="lg:col-span-7 relative hidden lg:block h-[600px]">
              <div className="absolute inset-0 bg-navy-800 border border-navy-600 p-4 rounded-sm">
                <div className="relative w-full h-full overflow-hidden bg-navy-900">
                  {SERVICES.map((service, index) => (
                    <Image
                      key={service.id}
                      src={service.img}
                      alt={service.title}
                      fill
                      className={`object-cover transition-opacity duration-700 ease-in-out ${activeService === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                    />
                  ))}
                  {/* Overlay technical UI */}
                  <div className="absolute top-4 right-4 bg-navy-900/80 backdrop-blur px-3 py-1 border border-navy-600 text-xs font-mono text-cyan">
                    SYS.ACTIVE: {SERVICES[activeService].id}
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-navy-900 to-transparent"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- 5. HOW WE WORK (PROCESS) --- */}
      <section id="process" className="py-24 md:py-32 relative">
        <div className="max-w-4xl mx-auto px-6 text-center mb-20">
          <div className="section-heading">
            <span className="text-cyan font-bold tracking-widest text-sm uppercase mb-2 block">// Operational Protocol</span>
            <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase">The DJV Process</h2>
            <p className="mt-6 text-slate-400 max-w-2xl mx-auto">We eliminate the uncertainty of hiring a contractor. Our process is transparent, structured, and designed to minimize disruption to your life.</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 relative timeline-container">
          {/* Vertical Line Background */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-navy-700 md:-translate-x-1/2"></div>
          {/* Animated Glow Line */}
          <div className="timeline-line-glow absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-cyan md:-translate-x-1/2 shadow-cyan-glow"></div>

          <div className="space-y-16 relative z-10">
            {[
              { num: "01", title: "Contact & Dispatch", desc: "Reach out via call or WhatsApp. We collect details, provide an upfront estimate if possible, and dispatch a team immediately for emergencies." },
              { num: "02", title: "Expert Diagnosis", desc: "We arrive on time. Using advanced tools, we pinpoint the exact issue—no guesswork. We present a clear, fixed quote before any work begins." },
              { num: "03", title: "Precision Repair", desc: "Work is executed using SABS-approved materials. We protect your property, work efficiently, and maintain a clean site." },
              { num: "04", title: "Sign-off & Guarantee", desc: "We test the system with you, explain the work done, and clean up completely. All workmanship is backed by our guarantee." }
            ].map((step, i) => (
              <div key={i} className={`timeline-step relative flex flex-col md:flex-row items-start md:items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Center Node */}
                <div className="absolute left-0 md:left-1/2 w-20 h-20 md:-translate-x-1/2 flex items-center justify-center bg-navy-800 border-2 border-cyan rounded-full z-20 shadow-[0_0_15px_rgba(100,255,218,0.2)]">
                  <span className="font-oswald text-2xl font-bold text-white">{step.num}</span>
                </div>

                {/* Content */}
                <div className={`ml-28 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-20 md:text-left' : 'md:pr-20 md:text-right'}`}>
                  <div className="bg-navy-900/50 border border-navy-700 p-8 rounded-sm hover:border-cyan/50 transition-colors backdrop-blur-sm">
                    <h3 className="font-oswald text-2xl text-white uppercase tracking-wide mb-3">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 6. EMERGENCY BREAKOUT CTA --- */}
      <section id="emergency" className="relative py-32 overflow-hidden bg-cyan">
        {/* Background Image (Darkened) */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1200&auto=format&fit=crop&q=80"
            alt="Emergency Plumbing"
            fill
            className="object-cover opacity-20 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-cyan/90 mix-blend-multiply"></div>
        </div>

        <div className="emergency-content relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-900 text-cyan rounded-full mb-8 shadow-2xl">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="font-oswald text-5xl md:text-7xl font-bold text-navy-900 uppercase tracking-tight mb-6">
            Got a Plumbing Emergency?
          </h2>
          <p className="text-navy-800 text-xl md:text-2xl font-medium max-w-3xl mx-auto mb-12">
            Burst pipe? Overflowing geyser? Don't wait. Our rapid-response team is on standby across Cape Town right now.
          </p>
          <a href="tel:+27716092729" className="inline-block bg-navy-900 text-white font-oswald text-3xl md:text-5xl font-bold py-6 px-10 md:px-16 rounded shadow-2xl hover:bg-white hover:text-navy-900 transition-all duration-300 transform hover:scale-105 tracking-wider">
            071 609 2729
          </a>
        </div>
      </section>

      {/* --- 7. CAPE TOWN COVERAGE --- */}
      <section className="py-24 bg-navy-900 border-b border-navy-700">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          
          <div className="section-heading">
            <span className="text-cyan font-bold tracking-widest text-sm uppercase mb-2 block">// Service Area</span>
            <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase mb-6">Cape Town Coverage</h2>
            <p className="text-slate-400 mb-10 text-lg">
              Local experts, never far away. We operate extensively across the Cape Peninsula, ensuring rapid response times when you need us most.
            </p>
            
            <div className="coverage-list grid grid-cols-2 gap-y-4 gap-x-8">
              {[
                "Southern Suburbs", "Northern Suburbs", "Atlantic Seaboard", 
                "CBD & City Bowl", "South Peninsula", "Milnerton & Table View",
                "Durbanville", "Bellville"
              ].map((area, i) => (
                <div key={i} className="coverage-item flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-cyan opacity-70" />
                  <span className="text-slate-300 font-medium">{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Abstract Map Graphic */}
          <div className="relative h-[400px] border border-navy-700 bg-navy-800/50 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-blueprint opacity-30"></div>
            {/* Abstract representations of areas */}
            <div className="relative w-64 h-64">
               <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-cyan/30 rounded-full animate-[spin_20s_linear_infinite]"></div>
               <div className="absolute top-1/3 left-1/3 w-20 h-20 border border-slate-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
               <MapPin className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-cyan drop-shadow-[0_0_10px_rgba(100,255,218,0.8)]" />
               
               {/* Radar sweep effect */}
               <div className="absolute top-1/2 left-1/2 w-32 h-[1px] bg-gradient-to-r from-cyan/0 via-cyan/50 to-cyan origin-left animate-[spin_4s_linear_infinite]"></div>
            </div>
          </div>

        </div>
      </section>

      {/* --- 8. CLIENT REVIEWS --- */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] text-navy-700/20 font-oswald font-bold pointer-events-none select-none">
          "
        </div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <span className="text-cyan font-bold tracking-widest text-sm uppercase mb-8 block">// Client Feedback</span>
          
          <div className="relative h-[250px] md:h-[200px]">
            {REVIEWS.map((review, index) => (
              <div 
                key={index}
                className={`absolute top-0 left-0 w-full transition-all duration-1000 ${activeReview === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}
              >
                <p className="text-2xl md:text-3xl font-light text-white leading-relaxed mb-8">
                  "{review.text}"
                </p>
                <div className="flex flex-col items-center justify-center">
                  <span className="font-oswald text-cyan uppercase tracking-wider text-lg">{review.name}</span>
                  <span className="text-slate-500 text-sm">{review.area}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-3 mt-12">
            {REVIEWS.map((_, index) => (
              <button 
                key={index}
                onClick={() => setActiveReview(index)}
                className={`w-12 h-1 transition-colors ${activeReview === index ? 'bg-cyan' : 'bg-navy-600 hover:bg-slate-500'}`}
                aria-label={`View review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --- 9. REQUEST A QUOTE --- */}
      <section id="contact" className="py-24 bg-navy-900 border-t border-navy-700 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-0 shadow-2xl">
          
          {/* Left: Image & Info */}
          <div className="relative p-12 md:p-16 flex flex-col justify-between min-h-[500px] bg-navy-800 overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&auto=format&fit=crop&q=80"
              alt="Plumbing Finish"
              fill
              className="object-cover opacity-20 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 to-navy-900/95"></div>
            
            <div className="relative z-10">
              <h2 className="font-oswald text-4xl font-bold text-white uppercase mb-4">Request a Quote</h2>
              <p className="text-slate-400 mb-12">For non-emergency work, renovations, or general inquiries, fill out the form. We aim to respond within 2 hours during business hours.</p>
              
              <div className="space-y-6">
                <a href="tel:+27716092729" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-navy-700 border border-navy-600 flex items-center justify-center group-hover:border-cyan transition-colors">
                    <Phone className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 uppercase tracking-widest">Call Us</span>
                    <span className="font-oswald text-xl text-white tracking-wide">071 609 2729</span>
                  </div>
                </a>
                <a href="mailto:info@djvplumbing.co.za" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-navy-700 border border-navy-600 flex items-center justify-center group-hover:border-cyan transition-colors">
                    <Mail className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 uppercase tracking-widest">Email Us</span>
                    <span className="font-manrope font-medium text-lg text-white">info@djvplumbing.co.za</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-navy-800 border border-navy-700 p-8 md:p-16 relative">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blueprint opacity-20"></div>
            
            <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="relative">
                  <input type="text" id="name" className="w-full bg-transparent border-b border-navy-600 py-3 text-white focus:outline-none focus:border-cyan transition-colors peer placeholder-transparent" placeholder="Name" required />
                  <label htmlFor="name" className="absolute left-0 -top-3.5 text-xs text-slate-500 font-bold uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-cyan">Full Name</label>
                </div>
                <div className="relative">
                  <input type="tel" id="phone" className="w-full bg-transparent border-b border-navy-600 py-3 text-white focus:outline-none focus:border-cyan transition-colors peer placeholder-transparent" placeholder="Phone" required />
                  <label htmlFor="phone" className="absolute left-0 -top-3.5 text-xs text-slate-500 font-bold uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-cyan">Phone Number</label>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="relative">
                  <input type="text" id="suburb" className="w-full bg-transparent border-b border-navy-600 py-3 text-white focus:outline-none focus:border-cyan transition-colors peer placeholder-transparent" placeholder="Suburb" required />
                  <label htmlFor="suburb" className="absolute left-0 -top-3.5 text-xs text-slate-500 font-bold uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-cyan">Suburb</label>
                </div>
                <div className="relative">
                  <select id="service" className="w-full bg-navy-800 border-b border-navy-600 py-3 text-white focus:outline-none focus:border-cyan transition-colors appearance-none cursor-pointer" required defaultValue="">
                    <option value="" disabled className="text-slate-500">Select Service Required</option>
                    <option value="emergency">Emergency Repair</option>
                    <option value="geyser">Geyser Issue</option>
                    <option value="leak">Leak Detection</option>
                    <option value="drain">Blocked Drain</option>
                    <option value="renovation">Renovation Quote</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="relative">
                <textarea id="message" rows={4} className="w-full bg-transparent border-b border-navy-600 py-3 text-white focus:outline-none focus:border-cyan transition-colors peer placeholder-transparent resize-none" placeholder="Message" required></textarea>
                <label htmlFor="message" className="absolute left-0 -top-3.5 text-xs text-slate-500 font-bold uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-cyan">Project Details / Issue</label>
              </div>

              <button type="submit" className="w-full bg-transparent border border-cyan text-cyan font-oswald text-xl uppercase tracking-widest py-4 hover:bg-cyan hover:text-navy-900 transition-colors">
                Send Request
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* --- 10. GLOBAL FOOTER --- */}
      <footer className="bg-navy-900 pt-20 pb-10 border-t border-navy-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand */}
            <div className="lg:col-span-1">
              <a href="#home" className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-cyan text-navy-900 flex items-center justify-center font-oswald font-bold text-sm rounded-sm">
                  DJV
                </div>
                <span className="font-oswald font-bold text-lg tracking-wide text-white">PLUMBING</span>
              </a>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Cape Town's trusted engineering-grade plumbing service. Precision, reliability, and cleanliness guaranteed.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-navy-600 text-xs text-slate-300 font-mono">
                <ShieldCheck className="w-4 h-4 text-cyan" />
                PIRB Reg: #PIRB-2024
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-oswald text-white tracking-widest uppercase mb-6 text-sm">Navigation</h4>
              <ul className="space-y-3">
                <li><a href="#home" className="text-slate-400 hover:text-cyan text-sm transition-colors">Home</a></li>
                <li><a href="#about" className="text-slate-400 hover:text-cyan text-sm transition-colors">About Us</a></li>
                <li><a href="#services" className="text-slate-400 hover:text-cyan text-sm transition-colors">Services</a></li>
                <li><a href="#process" className="text-slate-400 hover:text-cyan text-sm transition-colors">How We Work</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-oswald text-white tracking-widest uppercase mb-6 text-sm">Specialties</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>Geyser Installations</li>
                <li>Leak Detection</li>
                <li>Drain Camera Inspections</li>
                <li>Bathroom Renovations</li>
                <li>Emergency Repairs</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-oswald text-white tracking-widest uppercase mb-6 text-sm">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a href="tel:+27716092729" className="flex items-center gap-3 text-slate-400 hover:text-cyan transition-colors">
                    <Phone className="w-4 h-4" />
                    <span className="font-bold">071 609 2729</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@djvplumbing.co.za" className="flex items-center gap-3 text-slate-400 hover:text-cyan transition-colors">
                    <Mail className="w-4 h-4" />
                    <span>info@djvplumbing.co.za</span>
                  </a>
                </li>
                <li className="flex items-start gap-3 text-slate-400">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Servicing Cape Town &<br/>Surrounding Suburbs</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-navy-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-xs">
              &copy; 2026 DJV Plumbing. All rights reserved.
            </p>
            <p className="text-slate-600 text-xs font-mono">
              ENGINEERED FOR PRECISION
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
