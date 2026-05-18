import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { 
  ArrowDown, 
  Coins, 
  Wallet, 
  Terminal, 
  ChevronRight, 
  Copy,
  Award,
  Crown,
  Star,
  Users,
  Compass,
  Lock,
  CheckSquare
} from 'lucide-react'

// Shadcn Components
import { Toaster } from '@/components/ui/sonner'
import { toast } from 'sonner'
import { 
  Accordion, 
  AccordionItem, 
  AccordionTrigger, 
  AccordionContent 
} from '@/components/ui/accordion'
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogTrigger 
} from '@/components/ui/dialog'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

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

  // Interactive Mouse Follower Position
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Simulated Swap Widget State
  const [swapFrom, setSwapFrom] = useState('ETH')
  const [payAmount, setPayAmount] = useState('0.1')
  const [swapState, setSwapState] = useState<'idle' | 'connecting' | 'signing' | 'broadcasting' | 'success'>('idle')
  const [walletConnected, setWalletConnected] = useState(false)
  const [slippage, setSlippage] = useState('1.0%')

  // Mascot Outfit State
  const [activeOutfit, setActiveOutfit] = useState<'chilling' | 'streetwear' | 'genesis'>('chilling')

  // Live Terminal Logs State
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'SYSTEM // [12:10:02] INITIALIZING GHOST GANG NETWORK PROMPT...',
    'SYSTEM // [12:10:03] TELEMETRY STACK LOADED SUCCESSFUL.',
    'CONTRACT // [12:10:04] 0x75f12882d9008faf16d9147d36ea35dac048cccc CONFIRMED IN LIQUIDITY WELL.',
    'SECURITY // [12:10:08] LP BURN VERIFIED TO DEADBEEF ADDRESS.',
    'WARFARE // [12:10:12] GHOST MASSIVE MEME RAID COMPLETED IN SECTOR 9.'
  ])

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

  // Mouse move listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Live Terminal Log Generator
  useEffect(() => {
    const logPool = [
      'TRADE // 0x6d9f swapped 0.45 ETH for 112,500 $KLASSIC (🟢 GREEN CANDLE)',
      'TRADE // 0x2a1c swapped 2.1 ETH for 525,000 $KLASSIC (🚀 ROCKET CANDLE)',
      'WARFARE // Meme raid launched on X. Target: @cyber_streetwear. Squad mobilized.',
      'TELEMETRY // Drip Index surging past critical levels: +14.5% in 30 minutes.',
      'BOUNTY // Community mission #45 complete. @ghost_ninja awarded $50 rewards.',
      'SYSTEM // Renounced ownership validated on ETH Mainnet.',
      'TRADE // 0xfa3e swapped 10.0 SOL for 85,000 $KLASSIC (🟢 COMPLETED)',
      'WARFARE // Ghost Sticker bundle downloaded 450+ times in 1 hour.',
      'TELEMETRY // Chilling Index is at 100% optimal capacity. Vibes are high.'
    ]

    const interval = setInterval(() => {
      const randomLog = logPool[Math.floor(Math.random() * logPool.length)]
      const now = new Date()
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
      
      setTerminalLogs(prev => {
        const next = [...prev, `TELEMETRY // [${timeStr}] ${randomLog}`]
        if (next.length > 8) next.shift() // Cap at 8 logs
        return next
      })
    }, 4500)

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
      // Hero auto-play entrance animation (pure fade-in, no motion offset)
      const heroTl = gsap.timeline({ delay: 0.2 })
      heroTl.fromTo('.hero-title', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' })
        .fromTo('.hero-card', { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'power2.out' }, '-=0.5')
        .fromTo('.hero-ghost', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.6')
        .fromTo('.hero-paint', { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.6')
        .fromTo('.hero-crown', { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.5')
        .fromTo('.hero-scribble', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.4')

      // Section 2: Are You Ready (Flowing, Fade-in)
      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: section2Ref.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      })
      tl2.fromTo('.s2-paint', { opacity: 0 }, { opacity: 0.7, duration: 1.0, ease: 'power2.out' })
        .fromTo('.s2-headline', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.7')
        .fromTo('.s2-ghost', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.6')
        .fromTo('.s2-card', { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'power2.out' }, '-=0.6')
        .fromTo('.s2-stamp', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.5')
        .fromTo('.s2-countdown', { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.5')

      // Section 3: Why Klassic (Flowing, Fade-in)
      const tl3 = gsap.timeline({
        scrollTrigger: {
          trigger: section3Ref.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      })
      tl3.fromTo('.s3-paint', { opacity: 0 }, { opacity: 0.9, duration: 1.0, ease: 'power2.out' })
        .fromTo('.s3-headline', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.7')
        .fromTo('.s3-scribble', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.4')
        .fromTo('.s3-crown', { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.5')
        .fromTo('.s3-card', { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'power2.out' }, '-=0.6')
        .fromTo('.s3-ghost', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.6')
        .fromTo('.s3-stamp', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.5')

      // Section 4: The Time Is Now (Flowing, Fade-in)
      const tl4 = gsap.timeline({
        scrollTrigger: {
          trigger: section4Ref.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      })
      tl4.fromTo('.s4-paint', { opacity: 0 }, { opacity: 0.9, duration: 1.0, ease: 'power2.out' })
        .fromTo('.s4-headline', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.7')
        .fromTo('.s4-ghost', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.6')
        .fromTo('.s4-buttons', { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.5')

      // Section 5: Roadmap (flowing, Fade-in)
      gsap.fromTo('.s5-heading', { opacity: 0 }, {
        opacity: 1,
        scrollTrigger: {
          trigger: '.s5-heading',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      })

      gsap.utils.toArray<HTMLElement>('.roadmap-card').forEach((card) => {
        gsap.fromTo(card, { opacity: 0 }, {
          opacity: 1,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        })
      })

      // Section 6: Coming Soon & FAQs (Flowing, Fade-in)
      const tl6 = gsap.timeline({
        scrollTrigger: {
          trigger: section6Ref.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      })
      tl6.fromTo('.s6-paint', { opacity: 0 }, { opacity: 0.9, duration: 1.0, ease: 'power2.out' })
        .fromTo('.s6-headline', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.7')
        .fromTo('.s6-crown', { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.6')
        .fromTo('.s6-ghost', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.5')
        .fromTo('.s6-stamp', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.5')
        .fromTo('.faq-box', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.4')
        .fromTo('.s6-footer', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.6')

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
    toast.success('Contract Address Copied! 📋', {
      description: '0x75f12882d9008faf16d9147d36ea35dac048cccc',
      duration: 3000
    })
  }

  // Interactive Swap Calculator
  const getReceiveAmount = () => {
    const num = parseFloat(payAmount) || 0
    if (swapFrom === 'ETH') return (num * 250000).toLocaleString()
    if (swapFrom === 'SOL') return (num * 8500).toLocaleString()
    return (num * 100).toLocaleString() // USDC
  }

  // Swap transaction sequence simulation
  const handleSwap = () => {
    if (!walletConnected) {
      setSwapState('connecting')
      toast.loading('Connecting Web3 Wallet... 🔌', { id: 'swap-toast' })
      setTimeout(() => {
        setWalletConnected(true)
        setSwapState('idle')
        toast.success('Wallet Successfully Connected! (Simulated) 🦊', { id: 'swap-toast' })
      }, 1500)
      return
    }

    setSwapState('signing')
    toast.loading('Estimating Gas & Requesting Signature... ✍️', { id: 'swap-toast' })
    
    setTimeout(() => {
      setSwapState('broadcasting')
      toast.loading('Broadcasting transaction to ETH mainnet... 📡', { id: 'swap-toast' })
      
      setTimeout(() => {
        setSwapState('success')
        toast.success('Transaction Confirmed! 🎉 100% Green Candles!', {
          id: 'swap-toast',
          description: `Swapped ${payAmount} ${swapFrom} for ${getReceiveAmount()} $KLASSIC.`,
          duration: 4000,
        })
        
        // Append swap log to terminal
        const timeNow = new Date()
        const logTime = `${String(timeNow.getHours()).padStart(2, '0')}:${String(timeNow.getMinutes()).padStart(2, '0')}:${String(timeNow.getSeconds()).padStart(2, '0')}`
        setTerminalLogs(prev => [
          ...prev, 
          `TELEMETRY // [${logTime}] TRADE // SWAP SUCCESS: ${payAmount} ${swapFrom} -> ${getReceiveAmount()} $KLASSIC 🟢`
        ])

        // Reset state after a delay
        setTimeout(() => {
          setSwapState('idle')
        }, 5000)
      }, 2000)
    }, 2000)
  }

  // Outfit change bounce animation
  const handleOutfitChange = (outfit: 'chilling' | 'streetwear' | 'genesis') => {
    setActiveOutfit(outfit)
    toast.info(`Gear switched to: ${outfit.toUpperCase()} 👕`)
    gsap.fromTo('.showcase-ghost', 
      { scale: 0.8, rotation: -8, opacity: 0.4 }, 
      { scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.8)' }
    )
  }

  return (
    <div ref={mainRef} className="relative bg-[#0B0B0D] text-[#F6F6F7] overflow-x-hidden min-h-screen cyber-grid">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Mouse Radial Glow Follower (Visible on medium screen sizes and up) */}
      <div 
        className="mouse-follower-glow fixed hidden md:block" 
        style={{ 
          left: `${mousePos.x}px`, 
          top: `${mousePos.y}px`,
          pointerEvents: 'none'
        }} 
      />

      {/* Persistent Toast Notifications */}
      <Toaster position="bottom-right" richColors />

      {/* Persistent Nav */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-[4vw] py-[3vh] flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <img src="/ghost-mascot.png" alt="KLASSIC Ghost" className="w-10 h-10 object-contain hover:rotate-12 transition-transform duration-300" />
          <span className="font-display text-2xl tracking-wide select-none">
            <span className="text-[#D81D35]">K</span><span className="text-[#7CFF2E]">LASSIC</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 pointer-events-auto bg-black/40 px-6 py-2.5 rounded-[12px] border border-white/5 backdrop-blur-md">
          <a href="#story" className="font-mono text-xs uppercase tracking-[0.12em] text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">Story</a>
          <a href="#drip" className="font-mono text-xs uppercase tracking-[0.12em] text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">Mascot Gear</a>
          <a href="#roadmap" className="font-mono text-xs uppercase tracking-[0.12em] text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">Roadmap</a>
          <a href="#faqs" className="font-mono text-xs uppercase tracking-[0.12em] text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors">FAQs</a>
          <button onClick={copyToClipboard} className="btn-primary text-[10px] px-4 py-1.5 rounded-[8px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Wallet className="w-3.5 h-3.5" /> Buy $KLASSIC
          </button>
        </div>
      </nav>

      {/* Section 1: Hero - The Meme Language */}
      <section ref={section1Ref} id="story" className="z-10 bg-transparent py-[16vh] lg:py-[10vh] overflow-hidden min-h-[100vh] flex items-center justify-center w-full relative">
        {/* Red paint patches - Background */}
        <img src="/paint-red.png" alt="" className="hero-paint absolute left-[4vw] bottom-[5vh] w-[38vw] h-auto opacity-60 pointer-events-none mix-blend-screen" />
        <img src="/paint-red.png" alt="" className="hero-paint absolute right-[8vw] top-[10vh] w-[44vw] h-auto opacity-50 pointer-events-none mix-blend-screen" />

        <div className="relative z-20 w-full max-w-[90vw] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Title Block */}
          <div className="hero-title lg:col-span-6 flex flex-col items-start relative">
            <Badge className="mb-4 bg-[#7CFF2E]/10 hover:bg-[#7CFF2E]/20 text-[#7CFF2E] border-[#7CFF2E]/30 font-mono text-[10px] uppercase tracking-widest py-1 px-3">
              🔥 WEAPONIZED INTERNET CULTURE
            </Badge>
            <h1 className="font-display text-hero text-[#F6F6F7] uppercase tracking-tight">
              <span className="block">THE</span>
              <span className="block">MEME</span>
              <span className="block text-gradient">LANGUAGE</span>
            </h1>
            <p className="font-mono text-xs md:text-sm uppercase tracking-[0.15em] text-[#7CFF2E] mt-4 max-w-xl leading-relaxed">
              Forget dog coins. The ghost gang is here to rewrite the internet. 100% decentralized, 1000% classic.
            </p>
            {/* Scribble underline */}
            <div className="relative w-full max-w-lg h-[8vh] mt-4">
              <svg className="hero-scribble absolute inset-0 w-full h-full" viewBox="0 0 400 60" fill="none" preserveAspectRatio="none">
                <path d="M10 30 Q100 10 200 30 Q300 50 390 25" stroke="#D81D35" strokeWidth="4" strokeLinecap="round" fill="none" />
                <path d="M20 40 Q120 20 220 40 Q320 60 380 35" stroke="#D81D35" strokeWidth="3" strokeLinecap="round" fill="none" />
              </svg>
            </div>
            {/* Floating Crown Icon */}
            <img src="/crown-icon.png" alt="" className="hero-crown absolute -top-8 -right-8 w-16 md:w-24 h-auto z-10 pointer-events-none animate-float" />
          </div>

          {/* Right Column: Interactive Swap & Mascot Container Tabs */}
          <div className="hero-card lg:col-span-6 flex justify-center lg:justify-end">
            <div className="glass-card border-neon-gradient w-full max-w-[450px] rounded-[18px] overflow-hidden flex flex-col p-6 shadow-[0_22px_60px_rgba(0,0,0,0.55)] relative">
              <div className="scanner-line" />
              
              <Tabs defaultValue="mascot" className="w-full">
                <TabsList className="grid grid-cols-2 bg-black/40 border border-white/5 p-1 rounded-[10px] mb-6">
                  <TabsTrigger value="mascot" className="font-mono text-xs uppercase tracking-wider py-2 data-[state=active]:bg-[#7CFF2E] data-[state=active]:text-[#0B0B0D]">
                    👤 Ghost Card
                  </TabsTrigger>
                  <TabsTrigger value="swap" className="font-mono text-xs uppercase tracking-wider py-2 data-[state=active]:bg-[#7CFF2E] data-[state=active]:text-[#0B0B0D]">
                    🔄 Swap Terminal
                  </TabsTrigger>
                </TabsList>

                {/* Tab 1: Classic Mascot Showcase Card */}
                <TabsContent value="mascot" className="flex flex-col items-center justify-center py-4 relative min-h-[300px]">
                  <div className="absolute top-0 left-0 font-mono text-[9px] text-[#A7A7AD] uppercase tracking-[0.18em] bg-black/50 px-2.5 py-1.5 rounded border border-[#F6F6F7]/5 z-20">
                    Mascot ID: #0001 // CHILLING
                  </div>
                  <img src="/ghost-seated.png" alt="KLASSIC Ghost Mascot" className="hero-ghost w-[68%] h-auto object-contain z-10 animate-float" />
                  <div className="mt-4 font-mono text-[10px] text-[#7CFF2E] uppercase tracking-[0.15em] bg-[#7CFF2E]/5 border border-[#7CFF2E]/20 py-1.5 px-4 rounded-[6px]">
                    Status: Cozy Meme Lord
                  </div>
                </TabsContent>

                {/* Tab 2: Interactive Web3 Swap Widget */}
                <TabsContent value="swap" className="flex flex-col gap-4 py-2 min-h-[300px]">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs text-[#A7A7AD] uppercase tracking-wider">// Swap $KLASSIC</span>
                    <Badge variant="outline" className="font-mono text-[9px] border-[#7CFF2E]/30 text-[#7CFF2E] bg-[#7CFF2E]/5">
                      1 ETH = 250,000 $KLASSIC
                    </Badge>
                  </div>

                  {/* Sell/Pay Container */}
                  <div className="flex flex-col bg-black/30 p-3.5 rounded-[12px] border border-white/5 gap-2">
                    <div className="flex justify-between items-center text-xs font-mono text-[#A7A7AD]">
                      <span>You Pay</span>
                      <span>Balance: {walletConnected ? '1.45' : '0.00'} {swapFrom}</span>
                    </div>
                    <div className="flex gap-2">
                      <Input 
                        type="number" 
                        value={payAmount}
                        onChange={(e) => setPayAmount(e.target.value)}
                        className="cyber-input text-xl border-none outline-none focus:ring-0 focus-visible:ring-0 flex-1 px-1 h-9"
                        placeholder="0.0"
                        disabled={swapState !== 'idle'}
                      />
                      <select 
                        value={swapFrom} 
                        onChange={(e) => setSwapFrom(e.target.value)}
                        className="bg-[#141419] font-mono text-xs uppercase tracking-wider text-white border border-white/10 rounded-[8px] px-3 outline-none"
                        disabled={swapState !== 'idle'}
                      >
                        <option value="ETH">ETH</option>
                        <option value="SOL">SOL</option>
                        <option value="USDC">USDC</option>
                      </select>
                    </div>
                  </div>

                  {/* Arrow Indicator */}
                  <div className="flex justify-center -my-2.5 z-10">
                    <div className="bg-[#7CFF2E] text-[#0B0B0D] p-2 rounded-full border-4 border-[#141419] shadow-lg hover:scale-110 transition-transform cursor-pointer">
                      <ArrowDown className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Buy/Receive Container */}
                  <div className="flex flex-col bg-black/30 p-3.5 rounded-[12px] border border-white/5 gap-2">
                    <div className="flex justify-between items-center text-xs font-mono text-[#A7A7AD]">
                      <span>You Receive (Estimated)</span>
                      <span>Balance: 0 $KLASSIC</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-display text-2xl text-[#7CFF2E] tracking-wide px-1">
                        {getReceiveAmount()}
                      </span>
                      <Badge className="font-mono text-xs uppercase tracking-wider bg-black/50 text-[#F6F6F7] border border-white/10 py-1 px-3.5 rounded-[8px] h-7 flex items-center justify-center select-none">
                        👻 $KLASSIC
                      </Badge>
                    </div>
                  </div>

                  {/* Slippage details */}
                  <div className="flex justify-between items-center text-xs font-mono px-1">
                    <span className="text-[#A7A7AD]">Max Slippage:</span>
                    <div className="flex gap-1">
                      {['0.5%', '1.0%', '3.0%'].map((val) => (
                        <button
                          key={val}
                          onClick={() => setSlippage(val)}
                          className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border transition-colors ${
                            slippage === val 
                              ? 'bg-[#7CFF2E]/10 border-[#7CFF2E] text-[#7CFF2E]' 
                              : 'bg-transparent border-white/5 text-[#A7A7AD] hover:border-white/20'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button 
                    onClick={handleSwap}
                    className="w-full font-mono font-bold text-xs uppercase tracking-widest py-5 rounded-[12px] transition-all bg-[#7CFF2E] hover:bg-[#7CFF2E]/80 text-[#0B0B0D]"
                    disabled={swapState === 'signing' || swapState === 'broadcasting'}
                  >
                    {swapState === 'idle' && (!walletConnected ? '🔌 Connect Web3 Wallet' : '🔄 Instant Swap')}
                    {swapState === 'connecting' && '⚡ Pairing Wallet...'}
                    {swapState === 'signing' && '✍️ Signing Transaction Payload...'}
                    {swapState === 'broadcasting' && '📡 Broadcasting to Mempool...'}
                    {swapState === 'success' && '🎉 SWAPPED SUCCESS! (Glow Active)'}
                  </Button>

                  {/* Simulated Green Candle Success State indicator */}
                  {swapState === 'success' && (
                    <div className="mt-2 h-6 flex items-center justify-center animate-green-candle rounded-[6px]">
                      <span className="font-mono text-[10px] text-[#0B0B0D] font-bold tracking-widest uppercase">100% PURE GREEN CANDLE PROVEN</span>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Are You Ready & Live Terminal */}
      <section ref={section2Ref} className="z-20 bg-transparent py-[16vh] lg:py-[10vh] overflow-hidden min-h-[100vh] flex items-center justify-center w-full relative">
        {/* Red paint top-left - Background */}
        <img src="/paint-red.png" alt="" className="absolute left-[-10vw] top-[-5vh] w-[35vw] h-auto opacity-50 -rotate-12 pointer-events-none mix-blend-screen" />
        {/* Green paint patch - Background */}
        <img src="/paint-green.png" alt="" className="s2-paint absolute right-[-5vw] bottom-[5vh] w-[38vw] h-auto opacity-70 pointer-events-none mix-blend-screen" />

        {/* Circular text stamp - Floating */}
        <div className="s2-stamp absolute right-[4vw] top-[8vh] w-[140px] h-[140px] hidden lg:block z-10">
          <svg viewBox="0 0 200 200" className="w-full h-full circular-text">
            <defs>
              <path id="circlePath" d="M 100,100 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" />
            </defs>
            <text fill="#7CFF2E" fontSize="16" fontFamily="Space Mono" fontWeight="700" letterSpacing="4">
              <textPath href="#circlePath">KLASSIC • THE MEME LANGUAGE • </textPath>
            </text>
          </svg>
        </div>

        <div className="relative z-20 w-full max-w-[90vw] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Headline, Countdown & Live Terminal Log */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="s2-headline flex flex-col items-start">
              <h2 className="font-display text-section text-[#F6F6F7] uppercase tracking-tight">
                <span className="block">ARE YOU</span>
                <span className="block text-gradient">READY</span>
              </h2>
              <p className="font-mono text-xs md:text-sm uppercase tracking-[0.15em] text-[#7CFF2E] mt-3">
                // TO ASCEND FROM FACELESS GHOST TO MEME KING
              </p>
            </div>

            {/* Countdown */}
            <div className="s2-countdown flex flex-col items-start bg-black/40 border border-[#F6F6F7]/5 p-6 rounded-[18px] backdrop-blur-md w-full max-w-md">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#A7A7AD] mb-3 border-b border-[#F6F6F7]/10 pb-2 w-full">OFFICIAL DROP IN</p>
              <span ref={countdownRef} className="font-display text-3xl md:text-4xl text-[#F6F6F7] tracking-wider">02d : 14h : 36m : 09s</span>
            </div>

            {/* Live Telemetry Terminal Widget */}
            <div className="terminal-window rounded-[14px] overflow-hidden w-full max-w-lg mt-4 border border-[#7CFF2E]/20">
              <div className="terminal-header px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#7CFF2E]" />
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#7CFF2E] font-bold">GHOST GANG MEME INTELLIGENCE TERMINAL</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>
              <div className="terminal-body p-4 max-h-[160px] overflow-y-auto text-[9px] md:text-[10px] space-y-2 leading-relaxed bg-[#0B0B0D]/95">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="terminal-row whitespace-pre-wrap flex items-start gap-1">
                    <ChevronRight className="w-3 h-3 text-[#7CFF2E] flex-shrink-0 mt-0.5" />
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Streetwear Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end relative">
            <div className="s2-card w-full max-w-[480px] aspect-[4/3] rounded-[18px] overflow-hidden shadow-[0_22px_60px_rgba(0,0,0,0.55)] relative" style={{ transform: 'rotate(-1deg)' }}>
              <div className="absolute top-4 left-4 font-mono text-[10px] text-[#A7A7AD] uppercase tracking-[0.2em] bg-black/60 px-2.5 py-1.5 rounded border border-[#F6F6F7]/5 z-20">
                Style Code: #SW-99 // ACTIVE
              </div>
              <img src="/ghost-hoodie.png" alt="Ghost Streetwear" className="w-full h-full object-cover" />
            </div>

            {/* Ghost sticker floating relative to the card */}
            <img src="/ghost-mascot.png" alt="" className="s2-ghost ghost-sticker absolute -top-16 -left-12 w-28 md:w-40 h-auto z-30" />
            {/* Star icon */}
            <img src="/star-icon.png" alt="" className="absolute -bottom-8 -right-8 w-16 md:w-24 h-auto animate-float z-30 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Section 3: Mascot Outfit Showcase & Story */}
      <section ref={section3Ref} id="drip" className="z-30 bg-transparent py-[16vh] lg:py-[10vh] overflow-hidden min-h-[100vh] flex items-center justify-center w-full relative">
        {/* Red paint patch - Background */}
        <img src="/paint-red.png" alt="" className="s3-paint absolute left-[-8vw] bottom-[10vh] w-[36vw] h-auto opacity-70 pointer-events-none mix-blend-screen" />

        <div className="relative z-20 w-full max-w-[90vw] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Mascot Dynamic Outfit Selector */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start relative order-last lg:order-first">
            <div className="w-full max-w-[450px] glass-card border-neon-gradient rounded-[18px] p-6 flex flex-col items-center gap-6">
              <div className="w-full flex justify-between items-center border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] text-[#A7A7AD] uppercase tracking-wider">// Mascot Drip Inspector</span>
                <span className="font-mono text-[10px] text-[#7CFF2E] uppercase font-bold flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Dynamic telemetry
                </span>
              </div>

              {/* Dynamic Image frame */}
              <div className="w-full aspect-[4/5] rounded-[12px] bg-black/30 border border-white/5 flex items-center justify-center p-6 relative overflow-hidden">
                <div className="scanner-line" />
                
                {activeOutfit === 'chilling' && (
                  <img src="/ghost-seated.png" alt="Chilling Ghost" className="showcase-ghost w-[80%] h-auto object-contain z-10" />
                )}
                {activeOutfit === 'streetwear' && (
                  <img src="/ghost-hoodie.png" alt="Streetwear Ghost" className="showcase-ghost w-[80%] h-auto object-contain z-10" />
                )}
                {activeOutfit === 'genesis' && (
                  <img src="/ghost-mascot.png" alt="Genesis Ghost" className="showcase-ghost w-[80%] h-auto object-contain z-10" />
                )}

                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm border border-white/5 p-3 rounded-[8px] flex flex-col font-mono text-[9px] gap-1 z-20">
                  <div className="flex justify-between">
                    <span className="text-[#A7A7AD]">Active Gear:</span>
                    <span className="text-[#7CFF2E] uppercase font-bold">{activeOutfit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A7A7AD]">Outfit Status:</span>
                    <span>
                      {activeOutfit === 'chilling' && 'Extremely Cozy'}
                      {activeOutfit === 'streetwear' && 'Weaponized Street Drip'}
                      {activeOutfit === 'genesis' && 'Infinite Meme Potential'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Selector buttons */}
              <div className="w-full grid grid-cols-3 gap-2">
                {(['chilling', 'streetwear', 'genesis'] as const).map((gear) => (
                  <button
                    key={gear}
                    onClick={() => handleOutfitChange(gear)}
                    className={`font-mono text-[9px] uppercase tracking-wider py-2.5 rounded-[8px] border transition-all duration-300 ${
                      activeOutfit === gear
                        ? 'outfit-active bg-[#7CFF2E] text-[#0B0B0D] border-[#7CFF2E] font-bold shadow-[0_0_12px_rgba(124,255,46,0.3)]'
                        : 'bg-black/40 border-white/10 text-[#A7A7AD] hover:border-white/30'
                    }`}
                  >
                    {gear}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Title, Description, Stamp and Outfit Stats */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="s3-headline flex flex-col items-start relative w-full">
              <Badge className="mb-2 bg-[#D81D35]/10 text-[#D81D35] border-[#D81D35]/30 font-mono text-[10px] uppercase tracking-widest py-1 px-3">
                💀 THE STREET COIN FOR GHOSTS
              </Badge>
              <h2 className="font-display text-section text-[#F6F6F7] uppercase tracking-tight">
                <span className="block">WHY</span>
                <span className="block text-gradient">KLASSIC?</span>
              </h2>
              {/* Scribble lines */}
              <div className="relative w-full max-w-sm h-[6vh] mt-2">
                <svg className="s3-scribble absolute inset-0 w-full h-full" viewBox="0 0 300 50" fill="none" preserveAspectRatio="none">
                  <path d="M5 25 Q75 10 150 25 Q225 40 295 20" stroke="#7CFF2E" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M10 35 Q80 20 160 35 Q240 50 290 30" stroke="#D81D35" strokeWidth="2" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>

            <p className="s3-headline max-w-xl font-body text-[#A7A7AD] text-sm md:text-base leading-relaxed">
              Zero taxes. Locked liquidity. Contract renounced. No dev wallets to dump on you. While other projects chase dog bones, we're writing the ultimate meme dictionary. We don't ask for permission. We don't follow, we lead.
            </p>

            {/* Dynamic Interactive Outfit Telemetry Gauges */}
            <div className="w-full max-w-lg bg-black/40 border border-white/5 rounded-[14px] p-5 flex flex-col gap-4">
              <span className="font-mono text-[10px] text-[#A7A7AD] uppercase tracking-wider">// OUTSTAT GEAR TELEMETRY</span>
              
              {/* Stat 1: Drip Level */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between font-mono text-[10px]">
                  <span className="text-white">DRIP DENS-FACTOR:</span>
                  <span className="text-[#7CFF2E] font-bold">
                    {activeOutfit === 'chilling' && '84%'}
                    {activeOutfit === 'streetwear' && '99% [MAX]'}
                    {activeOutfit === 'genesis' && '92%'}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#7CFF2E] to-[#3BAA35] transition-all duration-700 ease-out" 
                    style={{ 
                      width: 
                        activeOutfit === 'chilling' ? '84%' : 
                        activeOutfit === 'streetwear' ? '99%' : '92%' 
                    }}
                  />
                </div>
              </div>

              {/* Stat 2: Chill Multiplier */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between font-mono text-[10px]">
                  <span className="text-white">CHILL VALUE RATING:</span>
                  <span className="text-[#7CFF2E] font-bold">
                    {activeOutfit === 'chilling' && '100% [COZY]'}
                    {activeOutfit === 'streetwear' ? '78%' : '85%'}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#7CFF2E] to-[#3BAA35] transition-all duration-700 ease-out" 
                    style={{ 
                      width: 
                        activeOutfit === 'chilling' ? '100%' : 
                        activeOutfit === 'streetwear' ? '78%' : '85%' 
                    }}
                  />
                </div>
              </div>

              {/* Stat 3: Meme Energy */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between font-mono text-[10px]">
                  <span className="text-white">MEME FORCE CAPACITY:</span>
                  <span className="text-[#7CFF2E] font-bold">
                    {activeOutfit === 'chilling' && '80%'}
                    {activeOutfit === 'streetwear' && '88%'}
                    {activeOutfit === 'genesis' && '100% [DIVINE]'}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#7CFF2E] to-[#3BAA35] transition-all duration-700 ease-out" 
                    style={{ 
                      width: 
                        activeOutfit === 'chilling' ? '80%' : 
                        activeOutfit === 'streetwear' ? '88%' : '100%' 
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Stamp and Sticker inline block */}
            <div className="flex items-center gap-6 mt-2">
              <div className="s3-stamp w-[100px] h-[100px] md:w-[120px] md:h-[120px] flex-shrink-0">
                <svg viewBox="0 0 200 200" className="w-full h-full circular-text">
                  <defs>
                    <path id="circlePath3" d="M 100,100 m -65,0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0" />
                  </defs>
                  <text fill="#7CFF2E" fontSize="14" fontFamily="Space Mono" fontWeight="700" letterSpacing="3">
                    <textPath href="#circlePath3">WE DONT FOLLOW • WE LEAD • </textPath>
                  </text>
                </svg>
              </div>
              <img src="/ghost-mascot.png" alt="" className="s3-ghost ghost-sticker w-24 md:w-32 h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: The Time Is Now */}
      <section ref={section4Ref} id="community" className="z-40 bg-transparent py-[16vh] lg:py-[10vh] overflow-hidden min-h-[100vh] flex items-center justify-center w-full relative">
        {/* Red paint patch - Background */}
        <img src="/paint-red.png" alt="" className="s4-paint absolute right-[-10vw] bottom-[-5vh] w-[58vw] h-auto opacity-70 pointer-events-none mix-blend-screen" />

        <div className="relative z-20 w-full max-w-[90vw] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Headlines & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start gap-8">
            <div className="s4-headline flex flex-col items-start relative">
              {/* Small red scribble inside headline */}
              <svg className="absolute -top-10 left-0 w-32 h-10" viewBox="0 0 100 30" fill="none">
                <path d="M5 15 Q50 5 95 15" stroke="#D81D35" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <h2 className="font-display text-section text-[#F6F6F7] uppercase tracking-tight">
                <span className="block">THE TIME</span>
                <span className="block text-gradient">IS NOW</span>
              </h2>
            </div>

            <p className="s4-headline max-w-xl font-body text-[#A7A7AD] text-base md:text-lg leading-relaxed">
              Welcome to the inner sanctum. Join the Ghost Gang, load your bags of $KLASSIC, and let's turn the internet green. The meme language is being written by the community, for the community, right now. Don't sit on the sidelines.
            </p>

            <div className="s4-buttons flex flex-col gap-3 w-full max-w-md">
              <div className="flex flex-wrap gap-4">
                <button onClick={copyToClipboard} className="btn-primary flex-1 min-w-[160px] flex items-center justify-center gap-2">
                  <Coins className="w-4 h-4" /> Copy Address CA
                </button>
                <a href="https://x.com/i/chat/group_join/g2050572973829210547/P4GChr34M" target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1 min-w-[160px] text-center flex items-center justify-center gap-2">
                  <Users className="w-4 h-4" /> Join XChat
                </a>
              </div>
              <p className="font-mono text-[10px] text-[#7CFF2E] tracking-wide uppercase mt-1">
                *Bags loaded with 100% pure green candles. NFA, DYOR.
              </p>
            </div>
          </div>

          {/* Right Column: Ghost Seated Sticker */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <img src="/ghost-seated.png" alt="" className="s4-ghost ghost-sticker w-full max-w-[320px] h-auto z-10 animate-float" />
            <img src="/star-icon.png" alt="" className="absolute top-0 -left-6 w-16 md:w-24 h-auto pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Section 5: Roadmap (Flowing & Interactive Dialogs) */}
      <section id="roadmap" className="relative z-50 bg-transparent py-[16vh] px-[8vw]">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-0">
          {/* Sticky left heading */}
          <div className="s5-heading lg:sticky lg:top-[18vh] lg:self-start lg:w-[38vw] flex-shrink-0">
            <Badge className="mb-2 bg-[#7CFF2E]/10 text-[#7CFF2E] border-[#7CFF2E]/30 font-mono text-[10px] uppercase tracking-widest py-1 px-3">
              📍 CRITICAL PHASES CHECKLIST
            </Badge>
            <h2 className="font-display text-[clamp(64px,7vw,140px)] text-[#F6F6F7] uppercase leading-none">
              THE<br /><span className="text-gradient">ROAD</span>MAP
            </h2>
            <p className="mt-6 font-body text-[#A7A7AD] text-base md:text-lg max-w-[28vw]">
              Click on each roadmap card to inspect active objectives and claim exclusive gang sticker drops.
            </p>
          </div>

          {/* Right content column */}
          <div className="flex-1 lg:ml-[8vw] space-y-6">
            
            {/* Step 01 Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <div className="roadmap-card card-klassic p-6 md:p-8 relative overflow-hidden group hover:border-[#7CFF2E]/30 transition-all cursor-pointer border border-white/5">
                  <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                    <img src="/crown-icon.png" alt="" className="w-16 h-16" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E] flex items-center gap-1.5">
                    <Badge className="bg-[#7CFF2E]/20 text-[#7CFF2E] border-none text-[8px] font-mono px-1.5 py-0.5">COMPLETED</Badge>
                    Step 01 // GENESIS
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl text-[#F6F6F7] mt-2 mb-3">Launch ➔</h3>
                  <p className="font-body text-[#A7A7AD] leading-relaxed text-sm">Fair launch on Ethereum. 100% Liquidity locked forever, contract renounced to the black hole. Absolutely zero team tokens or insider allocations.</p>
                </div>
              </DialogTrigger>
              <DialogContent className="bg-[#0B0B0D] border-[#7CFF2E]/30 text-[#F6F6F7] max-w-md rounded-[16px] p-6">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl text-gradient uppercase tracking-tight flex items-center gap-2">
                    <Crown className="w-6 h-6 text-[#7CFF2E]" /> Step 01 // GENESIS
                  </DialogTitle>
                  <DialogDescription className="font-mono text-xs text-[#A7A7AD] uppercase tracking-wider mt-1 border-b border-white/10 pb-2">
                    Phase status: 100% Operational
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-2.5 text-[#7CFF2E]">
                    <CheckSquare className="w-4 h-4 flex-shrink-0" />
                    <span>Fair launch on Ethereum (Uniswap v2 pool setup)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#7CFF2E]">
                    <CheckSquare className="w-4 h-4 flex-shrink-0" />
                    <span>100% LP Lock proof committed to deep space</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#7CFF2E]">
                    <CheckSquare className="w-4 h-4 flex-shrink-0" />
                    <span>Renounce ownership transaction published</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#7CFF2E]">
                    <CheckSquare className="w-4 h-4 flex-shrink-0" />
                    <span>Establish baseline mascot graphic vectors</span>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 text-center">
                  <Badge className="bg-[#7CFF2E]/10 border-[#7CFF2E]/30 text-[#7CFF2E] font-mono text-[9px] uppercase tracking-wider py-1 px-4">
                    🎉 Genesis sticker drops unlocked for raiders
                  </Badge>
                </div>
              </DialogContent>
            </Dialog>

            {/* Step 02 Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <div className="roadmap-card card-klassic p-6 md:p-8 relative overflow-hidden group hover:border-[#7CFF2E]/30 transition-all cursor-pointer border border-white/5">
                  <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                    <img src="/ghost-mascot.png" alt="" className="w-16 h-16" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E] flex items-center gap-1.5">
                    <Badge className="bg-yellow-500/20 text-yellow-500 border-none text-[8px] font-mono px-1.5 py-0.5">IN PROGRESS</Badge>
                    Step 02 // WARFARE
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl text-[#F6F6F7] mt-2 mb-3">Community ➔</h3>
                  <p className="font-body text-[#A7A7AD] leading-relaxed text-sm">Weekly meme warfare with $50 bounty prizes. Ghost sticker tournaments, viral raids, and daily community games. 1,258 legendary holders and counting.</p>
                </div>
              </DialogTrigger>
              <DialogContent className="bg-[#0B0B0D] border-yellow-500/30 text-[#F6F6F7] max-w-md rounded-[16px] p-6">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl text-gradient uppercase tracking-tight flex items-center gap-2">
                    <Users className="w-6 h-6 text-[#7CFF2E]" /> Step 02 // WARFARE
                  </DialogTitle>
                  <DialogDescription className="font-mono text-xs text-[#A7A7AD] uppercase tracking-wider mt-1 border-b border-white/10 pb-2">
                    Phase status: active deployment
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-2.5 text-[#7CFF2E]">
                    <CheckSquare className="w-4 h-4 flex-shrink-0" />
                    <span>Assemble core XChat and Telegram raider channels</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#7CFF2E]">
                    <CheckSquare className="w-4 h-4 flex-shrink-0" />
                    <span>Launch weekly meme warfare awards ($50 payout weekly)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-white/50">
                    <div className="w-4 h-4 rounded-[4px] border border-white/20 flex-shrink-0" />
                    <span>Reach 2,500 organic on-chain holders (Current: 1,258)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-white/50">
                    <div className="w-4 h-4 rounded-[4px] border border-white/20 flex-shrink-0" />
                    <span>Deploy high-drip mascot creator editor suite</span>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 text-center">
                  <Badge className="bg-yellow-500/10 border-yellow-500/30 text-yellow-500 font-mono text-[9px] uppercase tracking-wider py-1 px-4 animate-pulse">
                    ⚡ active task: raid targeted posts for bounty rewards
                  </Badge>
                </div>
              </DialogContent>
            </Dialog>

            {/* Step 03 Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <div className="roadmap-card card-klassic p-6 md:p-8 relative overflow-hidden group hover:border-[#7CFF2E]/30 transition-all cursor-pointer border border-white/5">
                  <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                    <img src="/star-icon.png" alt="" className="w-16 h-16" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E] flex items-center gap-1.5">
                    <Badge className="bg-[#D81D35]/20 text-[#D81D35] border-none text-[8px] font-mono px-1.5 py-0.5">NEXT PHASE</Badge>
                    Step 03 // ARSENAL
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl text-[#F6F6F7] mt-2 mb-3">Meme Drops ➔</h3>
                  <p className="font-body text-[#A7A7AD] leading-relaxed text-sm">Exclusive interactive NFT sticker drops for top raiders. Ultra-rare collectible Ghost cards, high-res community banners, and weaponized meme packs.</p>
                </div>
              </DialogTrigger>
              <DialogContent className="bg-[#0B0B0D] border-[#D81D35]/30 text-[#F6F6F7] max-w-md rounded-[16px] p-6">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl text-gradient uppercase tracking-tight flex items-center gap-2">
                    <Star className="w-6 h-6 text-[#7CFF2E]" /> Step 03 // ARSENAL
                  </DialogTitle>
                  <DialogDescription className="font-mono text-xs text-[#A7A7AD] uppercase tracking-wider mt-1 border-b border-white/10 pb-2">
                    Phase status: pending queue
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-2.5 text-white/50">
                    <div className="w-4 h-4 rounded-[4px] border border-white/20 flex-shrink-0" />
                    <span>Produce 55 exclusive NFT stickers (Streetwear & Crown editions)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-white/50">
                    <div className="w-4 h-4 rounded-[4px] border border-white/20 flex-shrink-0" />
                    <span>Integrate sticker smart contracts on ETH layer 2</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-white/50">
                    <div className="w-4 h-4 rounded-[4px] border border-white/20 flex-shrink-0" />
                    <span>Launch physical streetwear merch (hoodies, posters, stickers)</span>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 text-center">
                  <Badge className="bg-[#D81D35]/10 border-[#D81D35]/30 text-[#D81D35] font-mono text-[9px] uppercase tracking-wider py-1 px-4">
                    🔒 Drops will lock at 3,000 holders threshold
                  </Badge>
                </div>
              </DialogContent>
            </Dialog>

            {/* Step 04 Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <div className="roadmap-card card-klassic p-6 md:p-8 relative overflow-hidden group hover:border-[#7CFF2E]/30 transition-all cursor-pointer border border-white/5">
                  <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity rotate-12">
                    <img src="/crown-icon.png" alt="" className="w-16 h-16" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E] flex items-center gap-1.5">
                    <Badge className="bg-white/10 text-white/60 border-none text-[8px] font-mono px-1.5 py-0.5">LOCKED</Badge>
                    Step 04 // DOMINATION
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl text-[#F6F6F7] mt-2 mb-3">Expansion ➔</h3>
                  <p className="font-body text-[#A7A7AD] leading-relaxed text-sm">Tier-1 CEX listings, secret strategic partnerships, and multi-chain culture. CoinGecko application submitted. The Ghost Language goes global.</p>
                </div>
              </DialogTrigger>
              <DialogContent className="bg-[#0B0B0D] border-white/10 text-[#F6F6F7] max-w-md rounded-[16px] p-6">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl text-gradient uppercase tracking-tight flex items-center gap-2">
                    <Compass className="w-6 h-6 text-[#7CFF2E]" /> Step 04 // DOMINATION
                  </DialogTitle>
                  <DialogDescription className="font-mono text-xs text-[#A7A7AD] uppercase tracking-wider mt-1 border-b border-white/10 pb-2">
                    Phase status: locked (requires step 2 & 3)
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-2.5 text-white/30">
                    <Lock className="w-4 h-4 flex-shrink-0" />
                    <span>Apply for Tier-1 centralized trading platforms</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-white/30">
                    <Lock className="w-4 h-4 flex-shrink-0" />
                    <span>Publish multi-chain bridges (ETH ➔ SOL ➔ BASE)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-white/30">
                    <Lock className="w-4 h-4 flex-shrink-0" />
                    <span>Acquire high-visibility billboards in major capital sectors</span>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Token Info Card */}
            <div className="roadmap-card card-klassic p-6 md:p-8 border border-[#7CFF2E]/20">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7CFF2E]">// Token Info</span>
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
              <div className="mt-4 pt-4 border-t border-[#F6F6F7]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#A7A7AD] uppercase">Contract Address</p>
                  <button onClick={copyToClipboard} className="mt-1 font-mono text-sm text-[#7CFF2E] hover:text-[#F6F6F7] transition-colors break-all text-left flex items-center gap-1.5">
                    0x75f12882d9008faf16d9147d36ea35dac048cccc <Copy className="w-3.5 h-3.5 flex-shrink-0" />
                  </button>
                </div>
                <Badge variant="outline" className="h-7 border-[#7CFF2E]/30 bg-[#7CFF2E]/5 font-mono text-[9px] text-[#7CFF2E] uppercase py-1 px-3 self-start md:self-center">
                  🛡️ 100% Locked & Renounced
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative paint */}
        <img src="/paint-green.png" alt="" className="absolute left-[-8vw] top-[20vh] w-[20vw] h-auto opacity-40 pointer-events-none" />
        <img src="/paint-red.png" alt="" className="absolute right-[-6vw] bottom-[20vh] w-[18vw] h-auto opacity-40 pointer-events-none" />
      </section>

      {/* Section 6: Interactive FAQs & Footer */}
      <section ref={section6Ref} id="faqs" className="z-[60] bg-transparent py-[16vh] lg:py-[10vh] overflow-hidden min-h-[100vh] flex items-center justify-center w-full relative">
        {/* Green paint - Background */}
        <img src="/paint-green.png" alt="" className="s6-paint absolute left-[-10vw] bottom-[-10vh] w-[50vw] h-auto opacity-70 pointer-events-none mix-blend-screen" />

        {/* Circular stamp - Left floating */}
        <div className="s6-stamp absolute left-[6vw] top-[15vh] w-[120px] h-[120px] hidden lg:block z-10">
          <svg viewBox="0 0 200 200" className="w-full h-full circular-text">
            <defs>
              <path id="circlePath6" d="M 100,100 m -65,0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0" />
            </defs>
            <text fill="#7CFF2E" fontSize="14" fontFamily="Space Mono" fontWeight="700" letterSpacing="3">
              <textPath href="#circlePath6">THE MEME LANGUAGE • </textPath>
            </text>
          </svg>
        </div>

        <div className="relative z-20 w-full max-w-[90vw] mx-auto flex flex-col items-center justify-between min-h-[75vh] gap-12">
          {/* Main Hero block */}
          <div className="flex flex-col items-center text-center mt-6 relative w-full">
            {/* Crown floating above headline */}
            <img src="/crown-icon.png" alt="" className="s6-crown w-20 md:w-28 h-auto pointer-events-none animate-float mb-4" />

            <div className="s6-headline flex flex-col items-center">
              <h2 className="font-display text-coming text-[#F6F6F7] uppercase tracking-tight">
                <span className="block">COMING</span>
                <span className="block text-gradient">SOON</span>
              </h2>
              <p className="font-mono text-xs md:text-sm uppercase tracking-[0.15em] text-[#7CFF2E] mt-3">
                // THE GHOST DOMINANCE IS INEVITABLE. HODL OR CRY.
              </p>
            </div>
          </div>

          {/* Interactive FAQs Accordion Block */}
          <div className="faq-box w-full max-w-2xl bg-black/40 border border-white/5 p-6 rounded-[18px] backdrop-blur-md">
            <h3 className="font-display text-2xl text-gradient uppercase tracking-wider mb-6 flex items-center gap-2">
              ❓ FREQUENTLY ASKED PROTOCOLS
            </h3>
            
            <Accordion type="single" collapsible className="w-full font-mono text-xs text-[#A7A7AD] space-y-2">
              <AccordionItem value="what-is-klassic" className="border border-white/5 rounded-[10px] px-4 py-1.5 bg-[#0B0B0D]/50">
                <AccordionTrigger className="font-bold text-[#F6F6F7] hover:no-underline hover:text-[#7CFF2E] transition-colors py-2.5">
                  ❓ WHAT IS $KLASSIC?
                </AccordionTrigger>
                <AccordionContent className="font-body text-xs text-[#A7A7AD] pt-2 pb-4 leading-relaxed border-t border-white/5 mt-1.5">
                  $KLASSIC is a 100% decentralized meme currency designed for the street culture of the internet. We celebrate raw meme creative design, streetwear graphics, and digital gang fellowship. No business projections, just pure vibing and internet culture warfare.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="taxes" className="border border-white/5 rounded-[10px] px-4 py-1.5 bg-[#0B0B0D]/50">
                <AccordionTrigger className="font-bold text-[#F6F6F7] hover:no-underline hover:text-[#7CFF2E] transition-colors py-2.5">
                  ❓ WHAT ARE THE CONTRACT SAFETY STATS?
                </AccordionTrigger>
                <AccordionContent className="font-body text-xs text-[#A7A7AD] pt-2 pb-4 leading-relaxed border-t border-white/5 mt-1.5">
                  Absolutely 0% buy/sell transaction taxes. The contract ownership has been renounced, which means nobody can alter the code or change tax fees. 100% of the Uniswap pool liquidity tokens have been burned to a black hole dead address. Totally secure, community-driven ecosystem.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="how-to-buy" className="border border-white/5 rounded-[10px] px-4 py-1.5 bg-[#0B0B0D]/50">
                <AccordionTrigger className="font-bold text-[#F6F6F7] hover:no-underline hover:text-[#7CFF2E] transition-colors py-2.5">
                  ❓ HOW DO I ACQUIRE $KLASSIC?
                </AccordionTrigger>
                <AccordionContent className="font-body text-xs text-[#A7A7AD] pt-2 pb-4 leading-relaxed border-t border-white/5 mt-1.5">
                  Install MetaMask or Phantom wallet, acquire some ETH, and click on our interactive **Swap Terminal** at the top of this portal! Alternatively, copy our official Contract Address (CA) and swap on Uniswap v2 using the Ethereum Mainnet.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="raids" className="border border-white/5 rounded-[10px] px-4 py-1.5 bg-[#0B0B0D]/50">
                <AccordionTrigger className="font-bold text-[#F6F6F7] hover:no-underline hover:text-[#7CFF2E] transition-colors py-2.5">
                  ❓ HOW DO WEEKLY MEME BOUNTIES WORK?
                </AccordionTrigger>
                <AccordionContent className="font-body text-xs text-[#A7A7AD] pt-2 pb-4 leading-relaxed border-t border-white/5 mt-1.5">
                  We host massive raids and meme creation contests in our official channels. Users create funny artwork/memes with our mascot, post on social networks, and top curators are awarded $50 prizes direct to their Web3 wallets weekly! Click "Join XChat" to participate.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Social icons & Footer details */}
          <div className="s6-footer flex flex-col items-center gap-6 w-full mt-8 z-20">
            <div className="flex items-center gap-6">
              <a href="https://x.com/KLASSIC_cto" target="_blank" rel="noopener noreferrer" className="text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://x.com/i/chat/group_join/g2050572973829210547/P4GChr34M" target="_blank" rel="noopener noreferrer" className="text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
              </a>
              <a href="https://phantom.com/tokens/ethereum/0x75f12882d9008faf16d9147d36ea35dac048cccc" target="_blank" rel="noopener noreferrer" className="text-[#A7A7AD] hover:text-[#7CFF2E] transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zm-1-13H9v6h2V7zm4 0h-2v6h2V7zm-2 8H9v2h6v-2z"/>
                </svg>
              </a>
            </div>

            <p className="max-w-2xl font-mono text-[9px] md:text-[10px] text-[#5A5A60] text-center uppercase tracking-wider leading-relaxed border-t border-[#F6F6F7]/5 pt-4">
              Disclaimer: $KLASSIC is a pure meme token with zero financial utility, created for absolute vibes and internet entertainment. If you take this too seriously, our mascot might haunt your dreams (in a highly friendly way). Buy responsibly.
            </p>

            <div className="flex items-center gap-4 text-xs font-mono text-[#A7A7AD] mt-2">
              <span>© 2026 Klassic</span>
              <span>•</span>
              <a href="#" className="hover:text-[#7CFF2E] transition-colors">Terms of Memes</a>
              <span>•</span>
              <a href="#" className="hover:text-[#7CFF2E] transition-colors">Privacy of Vibes</a>
            </div>
          </div>

          {/* Ghost sticker floating in background corner */}
          <img src="/ghost-mascot.png" alt="" className="s6-ghost ghost-sticker absolute right-[-2vw] bottom-[15vh] w-24 md:w-44 h-auto z-10 opacity-40 pointer-events-none" />
        </div>
      </section>
    </div>
  )
}

export default App
