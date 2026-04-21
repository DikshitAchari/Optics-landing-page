'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { id: 'home',     label: 'Home' },
  { id: 'about',    label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'stores',   label: 'Stores' },
  { id: 'contact',  label: 'Contact' },
]

export default function Navbar({ activeSection, setActiveSection }) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id) => {
    setActiveSection(id)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5F5F0]/95 backdrop-blur-md shadow-sm border-b border-[#E5E5E5]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-full bg-[#A8BDB2] flex items-center justify-center shadow-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="8"  cy="12" r="5" stroke="#111" strokeWidth="1.8"/>
                <circle cx="16" cy="12" r="5" stroke="#111" strokeWidth="1.8"/>
                <line x1="13" y1="12" x2="11" y2="12" stroke="#111" strokeWidth="1.8"/>
              </svg>
            </div>
            <div className="leading-tight">
              <span
                className="block font-display text-[19px] font-600 tracking-wide text-[#111111]"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600 }}
              >
                High-End Eyesight
              </span>
              <span className="block text-[10px] tracking-[0.15em] text-[#A8BDB2] uppercase font-medium">
                Premium Optical
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNav(link.id)}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 rounded-md group ${
                    activeSection === link.id
                      ? 'text-[#111111]'
                      : 'text-[#555] hover:text-[#111111]'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#A8BDB2] rounded-full"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNav('contact')}
              className="hidden lg:block px-5 py-2 text-sm font-medium bg-[#111111] text-white rounded-full hover:bg-[#333] transition-colors duration-200 tracking-wide"
            >
              Book Appointment
            </button>

            <button
              className="lg:hidden w-9 h-9 flex flex-col justify-center items-center gap-[5px]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <span className={`block h-[1.5px] bg-[#111] transition-all duration-300 ${menuOpen ? 'w-5 rotate-45 translate-y-[6.5px]' : 'w-5'}`} />
              <span className={`block h-[1.5px] bg-[#111] transition-all duration-300 ${menuOpen ? 'w-0 opacity-0' : 'w-4'}`} />
              <span className={`block h-[1.5px] bg-[#111] transition-all duration-300 ${menuOpen ? 'w-5 -rotate-45 -translate-y-[6.5px]' : 'w-5'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#F5F5F0] border-t border-[#E5E5E5] overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`text-left py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#A8BDB2]/20 text-[#111]'
                      : 'text-[#555] hover:bg-[#E5E5E5]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNav('contact')}
                className="mt-2 py-3 px-4 bg-[#111] text-white rounded-full text-sm font-medium text-center"
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
