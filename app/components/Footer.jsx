'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Footer({ setActiveSection }) {
  const [email, setEmail]         = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) setSubscribed(true)
  }

  const nav = (id) => {
    setActiveSection(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#111111] text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <div
                className="text-2xl font-light text-white"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Stay updated with eye care tips
              </div>
              <div className="text-white/40 text-sm mt-1">Expert advice, exclusive offers & new arrivals</div>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-2 text-[#A8BDB2] font-medium">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8L6.5 11.5L13 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="px-5 py-3 bg-white/8 border border-white/15 rounded-full text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#A8BDB2] min-w-[240px]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#A8BDB2] text-[#111] font-semibold text-sm rounded-full hover:bg-white transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">

            {/* Brand */}
            <div className="col-span-2">
              <button onClick={() => nav('home')} className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-full bg-[#A8BDB2] flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="8"  cy="12" r="5" stroke="#111" strokeWidth="1.8"/>
                    <circle cx="16" cy="12" r="5" stroke="#111" strokeWidth="1.8"/>
                    <line x1="13" y1="12" x2="11" y2="12" stroke="#111" strokeWidth="1.8"/>
                  </svg>
                </div>
                <div className="leading-tight text-left">
                  <span
                    className="block text-white text-[17px] font-semibold"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    High-End Eyesight
                  </span>
                  <span className="block text-[#A8BDB2] text-[10px] tracking-[0.15em] uppercase">Premium Optical</span>
                </div>
              </button>
              <p className="text-white/40 text-sm leading-relaxed mb-5 max-w-[240px]">
                Goa's most trusted optical partner since 2009. Two stores, 50+ brands, 10,000+ happy customers.
              </p>
              <div className="flex gap-3">
                {['facebook', 'instagram', 'whatsapp'].map(s => (
                  <a
                    key={s}
                    href="#"
                    className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:border-[#A8BDB2] hover:text-[#A8BDB2] transition-all"
                  >
                    <span className="text-xs capitalize">{s[0].toUpperCase()}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Company */}
            <div>
              <div className="text-[#A8BDB2] text-xs tracking-widest uppercase font-medium mb-5">Company</div>
              <ul className="space-y-3 text-sm text-white/50">
                {[['about','About Us'], ['stores','Our Stores'], ['contact','Contact']].map(([id, label]) => (
                  <li key={id}>
                    <button onClick={() => nav(id)} className="hover:text-white transition-colors text-left">
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <div className="text-[#A8BDB2] text-xs tracking-widest uppercase font-medium mb-5">Products</div>
              <ul className="space-y-3 text-sm text-white/50">
                {['Men', 'Women', 'Kids', 'Sunglasses'].map(item => (
                  <li key={item}>
                    <button onClick={() => nav('products')} className="hover:text-white transition-colors text-left">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <div className="text-[#A8BDB2] text-xs tracking-widest uppercase font-medium mb-5">Services</div>
              <ul className="space-y-3 text-sm text-white/50">
                {['Eye Testing', 'Contact Lens', 'Frame Styling', 'Repairs'].map(item => (
                  <li key={item}>
                    <button onClick={() => nav('services')} className="hover:text-white transition-colors text-left">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stores */}
            <div>
              <div className="text-[#A8BDB2] text-xs tracking-widest uppercase font-medium mb-5">Stores</div>
              <div className="space-y-5">
                <div>
                  <a href="tel:+919876543210" className="text-white/60 hover:text-white text-xs font-medium transition-colors">
                    North Goa
                  </a>
                  <div className="text-white/30 text-xs mt-1">+91 98765 43210</div>
                </div>
                <div>
                  <a href="tel:+919876543211" className="text-white/60 hover:text-white text-xs font-medium transition-colors">
                    South Goa
                  </a>
                  <div className="text-white/30 text-xs mt-1">+91 98765 43211</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <div>© 2024 High-End Eyesight. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
