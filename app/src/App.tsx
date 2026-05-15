import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const mainRef = useRef<HTMLDivElement>(null)
  const section1Ref = useRef<HTMLDivElement>(null)
  const section2Ref = useRef<HTMLDivElement>(null)
  const section3Ref = useRef<HTMLDivElement>(null)
  const section4Ref = useRef<HTMLDivElement>(null)
  const section6Ref = useRef<HTMLDivElement>(null)
  const countdownRef = useRef<HTMLSpanElement>(null)

  // Countdown timer
  useEffect(() => {
    const targetDate = new Date('2026-06-01T00:00:00Z').getTime()
    const interval = setInterval(() => {
      const now = new Date().getTime()
      const diff = targetDate - now
      if (diff > 0 && countdownRef.current) {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24))
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        const s = Math.floor((diff % (1000 * 60)) / 1000)
        countdownRef.current.textContent = `${String(d).padStart(2, '0')}d : ${String(h).padStart(2, '0')}h : ${String(m).padStart(2, '0')}m : ${String(s).padStart(2, '0')}s`
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // GSAP Scroll Animations
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.5,
      wheelMultiplier: 0.9,
      infinite: false,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      // Hero auto-play entrance animation
      const heroTl = gsap.timeline({ delay: 0.2 })
      heroTl.fromTo('.hero-title', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
        .fromTo('.hero-card', { opacity: 0, x: '10vw', rotate: 6, scale: 0.94 }, { opacity: 1, x: 0, rotate: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, '-=0.5')
        .fromTo('.hero-ghost', { opacity: 0, scale: 0.7, rotate: -12 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(1.6)' }, '-=0.6')
        .fromTo('.hero-paint', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)' }, '-=0.6')
        .fromTo('.hero-crown', { opacity: 0, y: '-6vh' }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.5')
        .fromTo('.hero-scribble', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.4')

      // Section 1 Scroll Animation (Exit only - entrance handled above)
      const tl1 = gsap.timeline({
        scrollTrigger: {
          trigger: section1Ref.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set('.hero-title, .hero-card, .hero-ghost, .hero-paint, .hero-crown', { opacity: 1, x: 0, y: 0, scale: 1, rotate: (i: number) => i === 1 ? 1 : 0 })
          }
        }
      })

      // Phase 1 (0-30%): Hold settle state
      // Phase 2 (30-70%): Hold settle state
      // Phase 3 (70-100%): Exit animations
      tl1.fromTo('.hero-title', { x: 0, y: 0, opacity: 1 }, { x: '-18vw', y: '-8vh', opacity: 0, ease: 'power2.in' }, 0.7)
      tl1.fromTo('.hero-card', { x: 0, y: 0, rotate: 1, opacity: 1 }, { x: '18vw', y: '10vh', rotate: 8, opacity: 0, ease: 'power2.in' }, 0.7)
      tl1.fromTo('.hero-ghost', { x: 0, scale: 1, opacity: 1 }, { x: '22vw', scale: 1.15, opacity: 0, ease: 'power2.in' }, 0.72)
      tl1.fromTo('.hero-paint', { scale: 1, opacity: 1 }, { scale: 0.92, opacity: 0, ease: 'power2.in' }, 0.73)
      tl1.fromTo('.hero-crown', { y: 0, rotate: 0, opacity: 1 }, { y: '-10vh', rotate: 10, opacity: 0, ease: 'power2.in' }, 0.72)

      // Section 2: Are You Ready
      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: section2Ref.current,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        }
      })

      // Phase 1 (0-30%): Entrance
      tl2.fromTo('.s2-headline', { x: '-45vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out' }, 0)
      tl2.fromTo('.s2-ghost', { x: '40vw', scale: 0.7, rotate: 18, opacity: 0 }, { x: 0, scale: 1, rotate: 0, opacity: 1, ease: 'power2.out' }, 0)
      tl2.fromTo('.s2-card', { y: '70vh', scale: 0.85, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: 'power2.out' }, 0.02)
      tl2.fromTo('.s2-paint', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: 'power2.out' }, 0.04)
      tl2.fromTo('.s2-stamp', { rotate: -120, scale: 0.4, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, ease: 'power2.out' }, 0.06)
      tl2.fromTo('.s2-countdown', { y: '6vh', opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out' }, 0.08)

      // Phase 2 (30-70%): Settle with stamp rotation
      tl2.fromTo('.s2-stamp', { rotate: 0 }, { rotate: 45, ease: 'none' }, 0.3)

      // Phase 3 (70-100%): Exit
      tl2.fromTo('.s2-headline', { x: 0, opacity: 1 }, { x: '-18vw', opacity: 0, ease: 'power2.in' }, 0.7)
      tl2.fromTo('.s2-ghost', { x: 0, opacity: 1 }, { x: '16vw', opacity: 0, ease: 'power2.in' }, 0.7)
      tl2.fromTo('.s2-card', { x: 0, y: 0, opacity: 1 }, { x: '-18vw', y: '10vh', opacity: 0, ease: 'power2.in' }, 0.72)
      tl2.fromTo('.s2-paint', { scale: 1, opacity: 1 }, { scale: 0.9, opacity: 0, ease: 'power2.in' }, 0.73)
      tl2.fromTo('.s2-stamp', { scale: 1, opacity: 1 }, { scale: 0.6, opacity: 0, ease: 'power2.in' }, 0.74)

      // Section 3: Why Klassic
      const tl3 = gsap.timeline({
        scrollTrigger: {
          trigger: section3Ref.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      })

      // Phase 1 (0-30%): Entrance
      tl3.fromTo('.s3-headline', { x: '-45vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out' }, 0)
      tl3.fromTo('.s3-crown', { y: '-20vh', scale: 0.6, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: 'power2.out' }, 0.02)
      tl3.fromTo('.s3-card', { x: '45vw', scale: 0.88, opacity: 0 }, { x: 0, scale: 1, opacity: 1, ease: 'power2.out' }, 0.03)
      tl3.fromTo('.s3-ghost', { y: '50vh', scale: 0.7, rotate: -10, opacity: 0 }, { y: 0, scale: 1, rotate: 0, opacity: 1, ease: 'power2.out' }, 0.04)
      tl3.fromTo('.s3-paint', { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, ease: 'power2.out' }, 0.05)
      tl3.fromTo('.s3-stamp', { rotate: 90, scale: 0.5, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, ease: 'power2.out' }, 0.06)
      tl3.fromTo('.s3-scribble', { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.02)

      // Phase 2 (30-70%): Settle
      tl3.fromTo('.s3-stamp', { rotate: 0 }, { rotate: 30, ease: 'none' }, 0.3)

      // Phase 3 (70-100%): Exit
      tl3.fromTo('.s3-headline', { y: 0, opacity: 1 }, { y: '-12vh', opacity: 0, ease: 'power2.in' }, 0.7)
      tl3.fromTo('.s3-card', { x: 0, opacity: 1 }, { x: '16vw', opacity: 0, ease: 'power2.in' }, 0.71)
      tl3.fromTo('.s3-ghost', { x: 0, scale: 1, opacity: 1 }, { x: '-16vw', scale: 1.1, opacity: 0, ease: 'power2.in' }, 0.72)
      tl3.fromTo('.s3-paint', { scale: 1, opacity: 1 }, { scale: 0.9, opacity: 0, ease: 'power2.in' }, 0.73)
      tl3.fromTo('.s3-crown', { y: 0, opacity: 1 }, { y: '-10vh', opacity: 0, ease: 'power2.in' }, 0.73)

      // Section 4: The Time Is Now
      const tl4 = gsap.timeline({
        scrollTrigger: {
          trigger: section4Ref.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      })

      // Phase 1 (0-30%): Entrance
      tl4.fromTo('.s4-headline', { x: '-40vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out' }, 0)
      tl4.fromTo('.s4-ghost', { y: '60vh', scale: 0.65, rotate: 14, opacity: 0 }, { y: 0, scale: 1, rotate: 0, opacity: 1, ease: 'power2.out' }, 0.02)
      tl4.fromTo('.s4-paint', { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, ease: 'power2.out' }, 0.04)
      tl4.fromTo('.s4-buttons', { y: '6vh', opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out' }, 0.06)

      // Phase 2 (30-70%): Settle

      // Phase 3 (70-100%): Exit
      tl4.fromTo('.s4-headline', { y: 0, opacity: 1 }, { y: '-10vh', opacity: 0, ease: 'power2.in' }, 0.7)
      tl4.fromTo('.s4-ghost', { x: 0, scale: 1, opacity: 1 }, { x: '18vw', scale: 1.12, opacity: 0, ease: 'power2.in' }, 0.72)
      tl4.fromTo('.s4-paint', { opacity: 1 }, { opacity: 0, ease: 'power2.in' }, 0.74)

      // Section 5: Roadmap (flowing)
      gsap.fromTo('.s5-heading', { x: '-8vw', opacity: 0 }, {
        x: 0, opacity: 1,
        scrollTrigger: {
          trigger: '.s5-heading',
          start: 'top 80%',
          end: 'top 55%',
          scrub: 0.4,
        }
      })

      gsap.utils.toArray<HTMLElement>('.roadmap-card').forEach((card) => {
        gsap.fromTo(card, { y: '10vh', opacity: 0, rotate: -1.5 }, {
          y: 0, opacity: 1, rotate: 0,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 0.4,
          }
        })
      })

      // Section 6: Coming Soon
      const tl6 = gsap.timeline({
        scrollTrigger: {
          trigger: section6Ref.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        }
      })

      // Phase 1 (0-30%): Entrance
      tl6.fromTo('.s6-headline', { x: '-40vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out' }, 0)
      tl6.fromTo('.s6-crown', { y: '-20vh', scale: 0.6, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: 'power2.out' }, 0.02)
      tl6.fromTo('.s6-ghost', { x: '40vw', scale: 0.65, rotate: 18, opacity: 0 }, { x: 0, scale: 1, rotate: 0, opacity: 1, ease: 'power2.out' }, 0.03)
      tl6.fromTo('.s6-paint', { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, ease: 'power2.out' }, 0.04)
      tl6.fromTo('.s6-stamp', { rotate: 120, scale: 0.5, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, ease: 'power2.out' }, 0.05)
      tl6.fromTo('.s6-footer', { y: '6vh', opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out' }, 0.08)

      // Phase 2 (30-70%): Settle with stamp rotation
      tl6.fromTo('.s6-stamp', { rotate: 0 }, { rotate: 40, ease: 'none' }, 0.3)

      // Phase 3 (70-100%): Fade to black overlay
      tl6.fromTo('.s6-overlay', { opacity: 0 }, { opacity: 0.35, ease: 'power2.in' }, 0.7)

      // Global snap for pinned sections
      const pinned = ScrollTrigger.getAll().filter(st => st.vars.pin).sort((a, b) => a.start - b.start)
      const maxScroll = ScrollTrigger.maxScroll(window)

      if (maxScroll && pinned.length > 1) {
        const pinnedRanges = pinned.map(st => ({
          start: st.start / maxScroll,
          end: (st.end ?? st.start) / maxScroll,
          center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
        }))

        ScrollTrigger.create({
          snap: {
            snapTo: (value) => {
              const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02)
              if (!inPinned) return value
              const target = pinnedRanges.reduce((closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
                pinnedRanges[0]?.center ?? 0
              )
              return target
            },
            duration: { min: 0.15, max: 0.35 },
            delay: 0,
            ease: 'power2.out',
          }
        })
      }

    }, mainRef)

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
    }
  }, [])

  const copyToClipboard = () => {
    navigator.clipboard.writeText('0x75f12882d9008faf16d9147d36ea35dac048cccc')
    alert('Contract address copied!')
  }

  return (
    <div ref={mainRef} className="relative bg-[#0B0B0D] text-[#F6F6F7]">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Persistent Nav */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-[4vw] py-[3vh] flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <img src="/ghost-mascot.png" alt="KLASSIC Ghost" className="w-10 h-10 object-contain" />
          <span className="font-display text-2xl tracking-wide">
            <span className="text-[#D81D35]">K</span><span className="text-[#7CFF2E]">LASSIC</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 pointer-events-auto">
          <a href="#story" className="font-mono text-sm uppercase tracking-[0.12em] text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">Story</a>
          <a href="#roadmap" className="font-mono text-sm uppercase tracking-[0.12em] text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">Roadmap</a>
          <a href="#community" className="font-mono text-sm uppercase tracking-[0.12em] text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">Community</a>
          <button onClick={copyToClipboard} className="btn-primary text-xs">Buy $KLASSIC</button>
        </div>
      </nav>

      {/* Section 1: Hero - The Meme Language */}
      <section ref={section1Ref} id="story" className="section-pinned z-10 bg-[#0B0B0D]">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Title block */}
          <div className="hero-title absolute left-[8vw] top-[22vh] z-20">
            <h1 className="font-display text-hero text-[#F6F6F7] uppercase">
              <span className="block">THE</span>
              <span className="block">MEME</span>
              <span className="block text-gradient">LANGUAGE</span>
            </h1>
            {/* Scribble underline */}
            <svg className="hero-scribble absolute -bottom-4 left-0 w-[48vw] h-[12vh]" viewBox="0 0 400 60" fill="none">
              <path d="M10 30 Q100 10 200 30 Q300 50 390 25" stroke="#D81D35" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M20 40 Q120 20 220 40 Q320 60 380 35" stroke="#D81D35" strokeWidth="3" strokeLinecap="round" fill="none" />
            </svg>
          </div>

          {/* Photo card */}
          <div className="hero-card absolute left-[54vw] top-[16vh] w-[38vw] h-[56vh] rounded-[18px] overflow-hidden shadow-[0_22px_60px_rgba(0,0,0,0.55)]" style={{ transform: 'rotate(1deg)' }}>
            <img src="/hero-monkey.jpg" alt="Monkey" className="w-full h-full object-cover" />
          </div>

          {/* Red paint patches */}
          <img src="/paint-red.png" alt="" className="hero-paint absolute left-[6vw] top-[68vh] w-[38vw] h-auto opacity-90" />
          <img src="/paint-red.png" alt="" className="hero-paint absolute left-[40vw] top-[72vh] w-[44vw] h-auto opacity-80" />

          {/* Crown icon */}
          <img src="/crown-icon.png" alt="" className="hero-crown absolute left-[30vw] top-[52vh] w-[14vw] h-auto z-10" />

          {/* Ghost mascot */}
          <img src="/ghost-mascot.png" alt="KLASSIC Ghost" className="hero-ghost ghost-sticker absolute left-[48vw] top-[56vh] w-[24vw] h-auto z-20" />
        </div>
      </section>

      {/* Section 2: Are You Ready */}
      <section ref={section2Ref} className="section-pinned z-20 bg-[#0B0B0D]">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Red paint top-left */}
          <img src="/paint-red.png" alt="" className="absolute left-[-5vw] top-[-5vh] w-[35vw] h-auto opacity-70 -rotate-12" />

          {/* Headline */}
          <div className="s2-headline absolute left-[8vw] top-[20vh] z-20">
            <h2 className="font-display text-section text-[#F6F6F7] uppercase">
              <span className="block">ARE YOU</span>
              <span className="block text-gradient">READY</span>
            </h2>
          </div>

          {/* Ghost sticker */}
          <img src="/ghost-mascot.png" alt="" className="s2-ghost ghost-sticker absolute left-[56vw] top-[16vh] w-[20vw] h-auto z-10" />

          {/* Photo card */}
          <div className="s2-card absolute left-[12vw] top-[54vh] w-[46vw] h-[36vh] rounded-[18px] overflow-hidden shadow-[0_22px_60px_rgba(0,0,0,0.55)]" style={{ transform: 'rotate(-1deg)' }}>
            <img src="/doge-hoodie.jpg" alt="Doge" className="w-full h-full object-cover" />
          </div>

          {/* Star icon */}
          <img src="/star-icon.png" alt="" className="absolute right-[8vw] top-[48vh] w-[10vw] h-auto animate-float" />

          {/* Green paint patch */}
          <img src="/paint-green.png" alt="" className="s2-paint absolute left-[58vw] top-[60vh] w-[32vw] h-auto opacity-90" />

          {/* Circular text stamp */}
          <div className="s2-stamp absolute right-[6vw] bottom-[8vh] w-[14vw] h-[14vw]">
            <svg viewBox="0 0 200 200" className="w-full h-full circular-text">
              <defs>
                <path id="circlePath" d="M 100,100 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" />
              </defs>
              <text fill="#7CFF2E" fontSize="16" fontFamily="Space Mono" fontWeight="700" letterSpacing="4">
                <textPath href="#circlePath">KLASSIC • THE MEME LANGUAGE • </textPath>
              </text>
            </svg>
          </div>

          {/* Countdown */}
          <div className="s2-countdown absolute left-[8vw] top-[72vh] z-20">
            <p className="font-mono text-sm uppercase tracking-[0.12em] text-[#A7A7AD] mb-2">OFFICIAL DROP IN</p>
            <span ref={countdownRef} className="font-display text-3xl md:text-5xl text-[#F6F6F7]">02d : 14h : 36m : 09s</span>
          </div>
        </div>
      </section>

      {/* Section 3: Why Klassic */}
      <section ref={section3Ref} className="section-pinned z-30 bg-[#0B0B0D]">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Headline */}
          <div className="s3-headline absolute left-[8vw] top-[18vh] z-20">
            <h2 className="font-display text-section text-[#F6F6F7] uppercase">
              <span className="block">WHY</span>
              <span className="block text-gradient">KLASSIC?</span>
            </h2>
            {/* Scribble lines */}
            <svg className="s3-scribble absolute -bottom-2 left-0 w-[36vw] h-[10vh]" viewBox="0 0 300 50" fill="none">
              <path d="M5 25 Q75 10 150 25 Q225 40 295 20" stroke="#7CFF2E" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M10 35 Q80 20 160 35 Q240 50 290 30" stroke="#D81D35" strokeWidth="2" strokeLinecap="round" fill="none" />
              <path d="M0 40 Q70 30 140 40 Q210 50 280 35" stroke="#F6F6F7" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </div>

          {/* Microcopy */}
          <p className="s3-headline absolute left-[8vw] top-[52vh] max-w-[34vw] font-body text-[#A7A7AD] text-base md:text-lg leading-relaxed z-20">
            Community-run. No dev wallet. 100% memes. From faceless to king — we don't follow, we lead.
          </p>

          {/* Crown */}
          <img src="/crown-icon.png" alt="" className="s3-crown absolute left-[38vw] top-[18vh] w-[12vw] h-auto" />

          {/* Photo card */}
          <div className="s3-card absolute left-[50vw] top-[16vh] w-[42vw] h-[60vh] rounded-[18px] overflow-hidden shadow-[0_22px_60px_rgba(0,0,0,0.55)]" style={{ transform: 'rotate(1deg)' }}>
            <img src="/community-doge.jpg" alt="Community" className="w-full h-full object-cover" />
          </div>

          {/* Star icon top-right */}
          <img src="/star-icon.png" alt="" className="absolute right-[4vw] top-[12vh] w-[8vw] h-auto" />

          {/* Red paint patch */}
          <img src="/paint-red.png" alt="" className="s3-paint absolute left-[8vw] top-[64vh] w-[36vw] h-auto opacity-90" />

          {/* Ghost sticker */}
          <img src="/ghost-mascot.png" alt="" className="s3-ghost ghost-sticker absolute left-[36vw] top-[56vh] w-[24vw] h-auto z-10" />

          {/* Circular stamp */}
          <div className="s3-stamp absolute left-[12vw] bottom-[10vh] w-[12vw] h-[12vw]">
            <svg viewBox="0 0 200 200" className="w-full h-full circular-text">
              <defs>
                <path id="circlePath3" d="M 100,100 m -65,0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0" />
              </defs>
              <text fill="#7CFF2E" fontSize="14" fontFamily="Space Mono" fontWeight="700" letterSpacing="3">
                <textPath href="#circlePath3">WE DONT FOLLOW • WE LEAD • </textPath>
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* Section 4: The Time Is Now */}
      <section ref={section4Ref} id="community" className="section-pinned z-40 bg-[#0B0B0D]">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Small red scribble top-left */}
          <svg className="absolute left-[10vw] top-[14vh] w-[12vw] h-[6vh]" viewBox="0 0 100 30" fill="none">
            <path d="M5 15 Q50 5 95 15" stroke="#D81D35" strokeWidth="3" strokeLinecap="round" />
          </svg>

          {/* Headline */}
          <div className="s4-headline absolute left-[8vw] top-[22vh] z-20">
            <h2 className="font-display text-section text-[#F6F6F7] uppercase">
              <span className="block">THE TIME</span>
              <span className="block text-gradient">IS NOW</span>
            </h2>
          </div>

          {/* Microcopy */}
          <p className="s4-headline absolute left-[8vw] top-[52vh] max-w-[36vw] font-body text-[#A7A7AD] text-lg md:text-xl leading-relaxed z-20">
            Join the Ghost Gang. Be early. The meme language is being written right now.
          </p>

          {/* Buttons */}
          <div className="s4-buttons absolute left-[8vw] top-[66vh] flex flex-wrap gap-4 z-20">
            <button onClick={copyToClipboard} className="btn-primary">Buy $KLASSIC</button>
            <a href="https://x.com/i/chat/group_join/g2050572973829210547/P4GChr34M" target="_blank" rel="noopener noreferrer" className="btn-secondary">Join XChat</a>
          </div>

          {/* Star icon */}
          <img src="/star-icon.png" alt="" className="absolute right-[6vw] top-[16vh] w-[8vw] h-auto" />

          {/* Red paint patch */}
          <img src="/paint-red.png" alt="" className="s4-paint absolute left-[8vw] top-[62vh] w-[58vw] h-auto opacity-90" />

          {/* Ghost seated */}
          <img src="/ghost-seated.png" alt="" className="s4-ghost ghost-sticker absolute right-[6vw] top-[48vh] w-[28vw] h-auto z-10" />
        </div>
      </section>

      {/* Section 5: Roadmap (Flowing) */}
      <section id="roadmap" className="relative z-50 bg-[#0B0B0D] py-[12vh] px-[8vw]">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-0">
          {/* Sticky left heading */}
          <div className="s5-heading lg:sticky lg:top-[18vh] lg:self-start lg:w-[38vw] flex-shrink-0">
            <h2 className="font-display text-[clamp(64px,7vw,140px)] text-[#F6F6F7] uppercase leading-none">
              THE<br /><span className="text-gradient">ROAD</span>MAP
            </h2>
            <p className="mt-6 font-body text-[#A7A7AD] text-base md:text-lg max-w-[28vw]">
              From faceless to king. This is our journey.
            </p>
          </div>

          {/* Right content column */}
          <div className="flex-1 lg:ml-[8vw] space-y-6">
            {/* Step 01 */}
            <div className="roadmap-card card-klassic p-6 md:p-8 relative overflow-hidden group hover:border-[#7CFF2E]/30 transition-all">
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <img src="/crown-icon.png" alt="" className="w-16 h-16" />
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E]">Step 01</span>
              <h3 className="font-display text-3xl md:text-4xl text-[#F6F6F7] mt-2 mb-3">Launch</h3>
              <p className="font-body text-[#A7A7AD] leading-relaxed">Fair launch on Ethereum. Liquidity locked, contract renounced. No team tokens. CA: 0x75f1...cccc. The foundation is set.</p>
            </div>

            {/* Step 02 */}
            <div className="roadmap-card card-klassic p-6 md:p-8 relative overflow-hidden group hover:border-[#7CFF2E]/30 transition-all">
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <img src="/ghost-mascot.png" alt="" className="w-16 h-16" />
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E]">Step 02</span>
              <h3 className="font-display text-3xl md:text-4xl text-[#F6F6F7] mt-2 mb-3">Community</h3>
              <p className="font-body text-[#A7A7AD] leading-relaxed">Meme contests with $50 prizes, Ghost creation events, daily community games. 1,258 holders strong and growing. We reward creators.</p>
            </div>

            {/* Step 03 */}
            <div className="roadmap-card card-klassic p-6 md:p-8 relative overflow-hidden group hover:border-[#7CFF2E]/30 transition-all">
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <img src="/star-icon.png" alt="" className="w-16 h-16" />
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E]">Step 03</span>
              <h3 className="font-display text-3xl md:text-4xl text-[#F6F6F7] mt-2 mb-3">Meme Drops</h3>
              <p className="font-body text-[#A7A7AD] leading-relaxed">Limited-edition NFT sticker drops for holders. Collectible Ghost art, community-created banners, and exclusive meme packs.</p>
            </div>

            {/* Step 04 */}
            <div className="roadmap-card card-klassic p-6 md:p-8 relative overflow-hidden group hover:border-[#7CFF2E]/30 transition-all">
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity rotate-12">
                <img src="/crown-icon.png" alt="" className="w-16 h-16" />
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E]">Step 04</span>
              <h3 className="font-display text-3xl md:text-4xl text-[#F6F6F7] mt-2 mb-3">Expansion</h3>
              <p className="font-body text-[#A7A7AD] leading-relaxed">CEX listings, strategic partnerships, and cross-chain culture. Applied for CoinGecko. The meme language goes global.</p>
            </div>

            {/* Token Info Card */}
            <div className="roadmap-card card-klassic p-6 md:p-8 border border-[#7CFF2E]/20">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E]">Token Info</span>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="font-mono text-xs text-[#A7A7AD] uppercase">Ticker</p>
                  <p className="font-display text-2xl text-[#F6F6F7]">$KLASSIC</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#A7A7AD] uppercase">Chain</p>
                  <p className="font-display text-2xl text-[#F6F6F7]">ETH</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#A7A7AD] uppercase">Supply</p>
                  <p className="font-display text-2xl text-[#F6F6F7]">1B</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#A7A7AD] uppercase">Holders</p>
                  <p className="font-display text-2xl text-[#F6F6F7]">1,258</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#F6F6F7]/10">
                <p className="font-mono text-xs text-[#A7A7AD] uppercase">Contract Address</p>
                <button onClick={copyToClipboard} className="mt-1 font-mono text-sm text-[#7CFF2E] hover:text-[#F6F6F7] transition-colors break-all text-left">
                  0x75f12882d9008faf16d9147d36ea35dac048cccc
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative paint */}
        <img src="/paint-green.png" alt="" className="absolute left-[-8vw] top-[20vh] w-[20vw] h-auto opacity-40" />
        <img src="/paint-red.png" alt="" className="absolute right-[-6vw] bottom-[20vh] w-[18vw] h-auto opacity-40" />
      </section>

      {/* Section 6: Coming Soon */}
      <section ref={section6Ref} className="section-pinned z-[60] bg-[#0B0B0D]">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Fade overlay */}
          <div className="s6-overlay absolute inset-0 bg-black pointer-events-none z-30" />

          {/* Headline */}
          <div className="s6-headline absolute left-[8vw] top-[18vh] z-20">
            <h2 className="font-display text-coming text-[#F6F6F7] uppercase">
              <span className="block">COMING</span>
              <span className="block text-gradient">SOON</span>
            </h2>
          </div>

          {/* Crown */}
          <img src="/crown-icon.png" alt="" className="s6-crown absolute left-[52vw] top-[14vh] w-[14vw] h-auto" />

          {/* Ghost */}
          <img src="/ghost-mascot.png" alt="" className="s6-ghost ghost-sticker absolute right-[6vw] top-[56vh] w-[28vw] h-auto z-10" />

          {/* Green paint */}
          <img src="/paint-green.png" alt="" className="s6-paint absolute left-[6vw] top-[68vh] w-[50vw] h-auto opacity-90" />

          {/* Circular stamp */}
          <div className="s6-stamp absolute left-[14vw] bottom-[18vh] w-[12vw] h-[12vw]">
            <svg viewBox="0 0 200 200" className="w-full h-full circular-text">
              <defs>
                <path id="circlePath6" d="M 100,100 m -65,0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0" />
              </defs>
              <text fill="#7CFF2E" fontSize="14" fontFamily="Space Mono" fontWeight="700" letterSpacing="3">
                <textPath href="#circlePath6">THE MEME LANGUAGE • </textPath>
              </text>
            </svg>
          </div>

          {/* Social icons */}
          <div className="s6-footer absolute bottom-[10vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20">
            <div className="flex items-center gap-6">
              <a href="https://x.com/KLASSIC_cto" target="_blank" rel="noopener noreferrer" className="text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://x.com/i/chat/group_join/g2050572973829210547/P4GChr34M" target="_blank" rel="noopener noreferrer" className="text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
              </a>
              <a href="https://phantom.com/tokens/ethereum/0x75f12882d9008faf16d9147d36ea35dac048cccc" target="_blank" rel="noopener noreferrer" className="text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zm-1-13H9v6h2V7zm4 0h-2v6h2V7zm-2 8H9v2h6v-2z"/>
                </svg>
              </a>
            </div>
            <div className="flex items-center gap-4 text-sm font-mono text-[#A7A7AD]">
              <span>© 2026 Klassic</span>
              <span>•</span>
              <a href="#" className="hover:text-[#7CFF2E] transition-colors">Terms</a>
              <span>•</span>
              <a href="#" className="hover:text-[#7CFF2E] transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
