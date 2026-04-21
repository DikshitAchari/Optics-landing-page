'use client'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const slides = [
  {
    id: 0,
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1800&h=900&fit=crop&q=85',
    tag: 'New Collection 2024',
    accent: 'Precision Vision',
  },
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1800&h=900&fit=crop&q=85',
    tag: 'Designer Frames',
    accent: 'Iconic Style',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=1800&h=900&fit=crop&q=85',
    tag: 'Expert Eye Care',
    accent: 'Trusted Since 2009',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1548036161-2edb76e890e1?w=1800&h=900&fit=crop&q=85',
    tag: '50+ Premium Brands',
    accent: 'UV Protection',
  },
]

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.7, ease: [0.32, 0, 0.18, 1] } },
  exit:  (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0, transition: { duration: 0.55, ease: [0.32, 0, 0.18, 1] } }),
}

export default function Hero({ setActiveSection }) {
  const [[current, direction], setSlide] = useState([0, 0])

  const goTo = useCallback((next) => {
    setSlide(([cur]) => [next, next > cur ? 1 : -1])
  }, [])

  const next = useCallback(() => {
    setSlide(([cur, _]) => [(cur + 1) % slides.length, 1])
  }, [])

  const prev = useCallback(() => {
    setSlide(([cur, _]) => [(cur - 1 + slides.length) % slides.length, -1])
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Slide Images */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={`Slide ${current + 1}`}
            className="w-full h-full object-cover"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <motion.div
            key={`content-${current}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl"
          >
            {/* Tag */}
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-8 h-[1px] bg-[#A8BDB2]" />
              <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">
                {slides[current].tag}
              </span>
            </div>

            {/* Main Headline */}
            <h1
              className="text-white leading-none mb-4"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              <span className="block text-[68px] lg:text-[96px] font-light italic text-[#A8BDB2]">
                HIGH-END
              </span>
              <span className="block text-[68px] lg:text-[96px] font-semibold tracking-tight -mt-3">
                EYESIGHT
              </span>
            </h1>

            <p className="text-white/80 text-lg lg:text-xl font-light mb-8 max-w-lg leading-relaxed">
              Advanced Eye Care Technology at Your Service
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setActiveSection('products')}
                className="px-8 py-3.5 bg-white text-[#111] text-sm font-semibold tracking-wide rounded-full hover:bg-[#A8BDB2] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Our Rich Collection
              </button>
              <button
                onClick={() => setActiveSection('contact')}
                className="px-8 py-3.5 border border-white/70 text-white text-sm font-medium tracking-wide rounded-full hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm"
              >
                More Discounts
              </button>
            </div>

            {/* Accent */}
            <div className="mt-10 flex items-center gap-3">
              <span className="w-12 h-[1px] bg-[#A8BDB2]/60" />
              <span
                className="text-[#A8BDB2] text-xl italic"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {slides[current].accent}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Arrow Controls */}
      <button
        onClick={prev}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white/20 hover:border-white transition-all duration-200 backdrop-blur-sm"
        aria-label="Previous"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8L10 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white/20 hover:border-white transition-all duration-200 backdrop-blur-sm"
        aria-label="Next"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 3L11 8L6 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? 'w-8 h-2 bg-[#A8BDB2]'
                : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-8 lg:right-10 z-20 text-white/50 text-sm font-mono">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </section>
  )
}
