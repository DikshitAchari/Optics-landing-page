'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
  {
    id: 'eye-testing',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="1.8"/>
        <line x1="14" y1="4"  x2="14" y2="7"  stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="14" y1="21" x2="14" y2="24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="4"  y1="14" x2="7"  y2="14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="21" y1="14" x2="24" y2="14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Computerized Eye Testing',
    duration: '30–45 minutes',
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&h=500&fit=crop&q=85',
    desc: 'Our advanced computerized eye examination uses the latest auto-refractor and slit-lamp technology to provide a precise assessment of your vision. Our certified optometrists analyze the complete health of your eyes, not just your refractive error.',
    bullets: [
      'Digital Auto-Refraction & Keratometry',
      'Slit-Lamp Biomicroscopy for eye health',
      'Intraocular Pressure measurement',
      'Colour vision & depth perception tests',
      'Detailed prescription printout provided',
      'Children\'s vision assessment available',
    ],
  },
  {
    id: 'contact-lens',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <ellipse cx="14" cy="14" rx="10" ry="6" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
    title: 'Contact Lens Fitting',
    duration: '45–60 minutes',
    img: 'https://images.unsplash.com/photo-1583394293214-b85e29ad23f6?w=700&h=500&fit=crop&q=85',
    desc: 'Not all contact lenses fit the same way. Our specialized contact lens fitting service ensures you receive lenses perfectly tailored to your eye\'s unique curvature and your lifestyle needs. We carry daily, monthly, toric, and multifocal options.',
    bullets: [
      'Corneal topography & curvature mapping',
      'Trial lens fitting & comfort assessment',
      'Prescription verification with contact lens',
      'Proper insertion & removal training',
      'Daily, monthly, toric & multifocal lenses',
      'Follow-up care & replacement guidance',
    ],
  },
  {
    id: 'frame-styling',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3"  y="9" width="10" height="10" rx="3" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="15" y="9" width="10" height="10" rx="3" stroke="currentColor" strokeWidth="1.8"/>
        <line x1="13" y1="14" x2="15" y2="14" stroke="currentColor" strokeWidth="1.8"/>
        <line x1="3"  y1="14" x2="1"  y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="25" y1="14" x2="27" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Frame Styling & Consultation',
    duration: '20–30 minutes',
    img: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=700&h=500&fit=crop&q=85',
    desc: 'Finding the perfect frame is an art. Our dedicated styling consultants work with you to identify frames that complement your face shape, skin tone, and personal style. With 500+ frames across 50+ brands, your ideal pair is waiting.',
    bullets: [
      'Face shape analysis & frame matching',
      'Skin tone & colour palette consultation',
      'Lifestyle & activity-based selection',
      'Fit & comfort adjustment on the spot',
      'Access to 50+ brands from around the world',
      'Virtual try-on assistance available',
    ],
  },
  {
    id: 'repairs',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 22L20 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="22" cy="6" r="3" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="6"  cy="22" r="3" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M14 14L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Frame Repairs & Adjustments',
    duration: '10–30 minutes',
    img: 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=700&h=500&fit=crop&q=85',
    desc: 'Don\'t let a bent frame or loose screw ruin your day. Our skilled technicians provide fast, professional repairs for most eyewear brands. We offer lifetime free adjustments on all frames purchased from our stores.',
    bullets: [
      'Nose pad replacement & alignment',
      'Hinge repair & screw tightening',
      'Frame reshaping & bend correction',
      'Lens re-seating & tightening',
      'Free lifetime adjustments for store purchases',
      'Same-day service for most repairs',
    ],
  },
]

const steps = [
  { num: '01', title: 'Book Appointment',  desc: 'Call, walk in, or use our online form to schedule at your preferred store and time.' },
  { num: '02', title: 'Eye Examination',   desc: 'Our optometrist conducts a thorough computerized eye test and health assessment.' },
  { num: '03', title: 'Frame Selection',   desc: 'Browse our curated collection with guidance from our expert styling consultants.' },
  { num: '04', title: 'Ready to See',      desc: 'Your lenses are crafted and fitted within 24–72 hours. Enjoy perfect vision!' },
]

export default function ServicesSection() {
  const [active, setActive] = useState('eye-testing')
  const currentService = services.find(s => s.id === active)

  return (
    <div className="bg-[#F5F5F0] pt-28 pb-20">

      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">What We Offer</span>
          <h1
            className="mt-2 text-6xl font-light text-[#111]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Our Services
          </h1>
          <p className="text-[#666] mt-3 max-w-xl mx-auto">
            Comprehensive eye care from diagnosis to styling — everything you need under one roof.
          </p>
        </motion.div>

        {/* Service Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {services.map(s => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                active === s.id
                  ? 'bg-[#111] text-white shadow-md'
                  : 'bg-white text-[#555] border border-[#E5E5E5] hover:border-[#A8BDB2]'
              }`}
            >
              <span className={active === s.id ? 'text-[#A8BDB2]' : 'text-[#A8BDB2]'}>
                {s.icon}
              </span>
              {s.title.split(' ').slice(0, 2).join(' ')}
            </button>
          ))}
        </div>

        {/* Active Service Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-10 items-start bg-white rounded-3xl overflow-hidden shadow-sm"
          >
            {/* Image */}
            <div className="relative h-[380px] lg:h-[500px]">
              <img
                src={currentService.img}
                alt={currentService.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/5" />
              <div className="absolute bottom-6 left-6">
                <span className="bg-white/95 backdrop-blur-sm text-[#111] text-sm font-medium px-4 py-2 rounded-full shadow">
                  ⏱ {currentService.duration}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-10">
              <div className="text-[#A8BDB2] mb-4">{currentService.icon}</div>
              <h2
                className="text-4xl font-light text-[#111] mb-4"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {currentService.title}
              </h2>
              <p className="text-[#555] text-base leading-relaxed mb-6">{currentService.desc}</p>

              <ul className="space-y-2.5">
                {currentService.bullets.map((b, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                    className="flex items-center gap-3 text-sm text-[#444]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#A8BDB2]/20 flex items-center justify-center flex-shrink-0">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5L4.5 7.5L8 3" stroke="#A8BDB2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {b}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── How It Works ── */}
      <section className="mt-24 bg-[#111] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Simple Process</span>
            <h2
              className="mt-2 text-5xl font-light text-white"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              How It Works
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* connector line */}
            <div className="hidden lg:block absolute top-8 left-[20%] right-[20%] h-[1px] bg-[#A8BDB2]/25" />

            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 rounded-full border-2 border-[#A8BDB2]/40 flex items-center justify-center mx-auto mb-5 bg-[#1a1a1a] relative z-10">
                  <span
                    className="text-[#A8BDB2] text-2xl font-light"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {step.num}
                  </span>
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
