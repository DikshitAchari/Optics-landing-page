'use client'
import { motion } from 'framer-motion'

const stats = [
  { number: '2',     label: 'Store Locations',    sub: 'North & South Goa' },
  { number: '15+',   label: 'Years Experience',   sub: 'Trusted Since 2009' },
  { number: '10K+',  label: 'Happy Customers',    sub: 'Across Goa' },
  { number: '50+',   label: 'Premium Brands',     sub: 'Curated Selection' },
  { number: '4.9/5', label: 'Customer Rating',    sub: 'Average Score' },
]

const collections = [
  {
    title: "Men's Eyewear",
    count: '120+ Styles',
    desc: 'Bold, sophisticated frames',
    img: 'https://images.unsplash.com/photo-1514897575457-c4db467cf78e?w=600&h=400&fit=crop&q=80',
    color: '#2a3d35',
  },
  {
    title: "Women's Eyewear",
    count: '150+ Styles',
    desc: 'Elegant & expressive styles',
    img: 'https://images.unsplash.com/photo-1583394293214-b85e29ad23f6?w=600&h=400&fit=crop&q=80',
    color: '#6e4e6e',
  },
  {
    title: "Kids' Eyewear",
    count: '60+ Styles',
    desc: 'Fun, durable, safe frames',
    img: 'https://images.unsplash.com/photo-1576462231093-d92ca3c8e17c?w=600&h=400&fit=crop&q=80',
    color: '#1a4a6e',
  },
  {
    title: 'Sunglasses',
    count: '200+ Styles',
    desc: 'UV protection meets style',
    img: 'https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=600&h=400&fit=crop&q=80',
    color: '#4a3520',
  },
]

const whyUs = [
  { icon: '🔬', title: 'Advanced Eye Testing',      desc: 'Computerized precision diagnostics' },
  { icon: '👓', title: 'Stylish Frame Collection',  desc: '50+ premium international brands' },
  { icon: '🎓', title: 'Expert Guidance',           desc: 'Certified optometrists on staff' },
  { icon: '🤝', title: 'After Sales Support',       desc: 'Lifetime frame adjustments' },
  { icon: '⭐', title: '15+ Years Trusted',         desc: 'Serving Goa since 2009' },
  { icon: '💛', title: 'Personalized Care',         desc: 'Tailored to your unique needs' },
]

const testimonials = [
  {
    name: 'Deepak Pai',
    location: 'Ponda',
    rating: 5,
    text: 'Exceptional service and a vast collection! The staff helped me find the perfect frames that suit my face shape. The eye testing was thorough and professional. Highly recommend to everyone.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&q=80',
  },
  {
    name: 'Priya Naik',
    location: 'Panaji',
    rating: 5,
    text: 'I\'ve been coming here for years! Dr. Prabhu is incredibly knowledgeable and always takes time to explain everything. The latest lens technology has transformed my vision. Worth every penny!',
    img: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=120&h=120&fit=crop&q=80',
  },
  {
    name: "Rajan D'Souza",
    location: 'Margao',
    rating: 5,
    text: 'Best optical store in Goa without a doubt. Premium brands, competitive pricing and the after-sales support is fantastic. My progressive lenses took just 2 days and fit perfectly.',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&q=80',
  },
]

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } }
}
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function HomeSection({ setActiveSection }) {
  return (
    <div className="bg-[#F5F5F0]">

      {/* ── Stats Bar ── */}
      <section className="bg-[#111111] py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-0 lg:divide-x lg:divide-white/10"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="text-center lg:px-6">
                <div
                  className="text-[#A8BDB2] text-3xl lg:text-4xl font-semibold mb-1"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {s.number}
                </div>
                <div className="text-white text-sm font-medium">{s.label}</div>
                <div className="text-white/40 text-xs mt-0.5">{s.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Collections ── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Explore</span>
            <h2
              className="mt-2 text-5xl lg:text-6xl font-light text-[#111] leading-tight"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Our Collections
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {collections.map((col, i) => (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{ height: '360px' }}
                onClick={() => setActiveSection?.('products')}
              >
                <img
                  src={col.img}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-[#A8BDB2] text-xs tracking-wider uppercase">{col.count}</span>
                  <h3
                    className="text-white text-2xl font-medium mt-1"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {col.title}
                  </h3>
                  <p className="text-white/70 text-sm mt-1">{col.desc}</p>
                  <div className="mt-3 flex items-center gap-2 text-[#A8BDB2] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Explore</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden h-[500px]">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=900&fit=crop&q=85"
                  alt="Eye care professional"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#A8BDB2]/20 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#111] text-white rounded-2xl px-6 py-4 shadow-2xl">
                <div
                  className="text-[#A8BDB2] text-3xl font-semibold"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  15+
                </div>
                <div className="text-xs text-white/60 mt-0.5">Years of Trust</div>
              </div>
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Why Choose Us</span>
              <h2
                className="mt-3 text-5xl font-light text-[#111] leading-tight mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Dedicated to Your <br />
                <em className="text-[#A8BDB2]">Perfect Vision</em>
              </h2>
              <p className="text-[#555] text-base leading-relaxed mb-10">
                For over 15 years, we've been Goa's most trusted optical partner, combining advanced technology with genuine personal care to give you the clearest, most comfortable vision possible.
              </p>

              <div className="grid grid-cols-2 gap-5">
                {whyUs.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-2xl mt-0.5">{item.icon}</span>
                    <div>
                      <div className="font-semibold text-sm text-[#111]">{item.title}</div>
                      <div className="text-[#888] text-xs mt-0.5">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 lg:py-28 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Reviews</span>
            <h2
              className="mt-2 text-5xl font-light text-[#111]"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              What Our Customers Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <svg key={j} width="14" height="14" viewBox="0 0 14 14" fill="#d4a017">
                      <path d="M7 1l1.5 4.5H14l-4 3 1.5 4.5L7 10.5 2.5 13 4 8.5 0 5.5h5.5z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-[#444] text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#E5E5E5]">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-sm text-[#111]">{t.name}</div>
                    <div className="text-[#888] text-xs">{t.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="relative py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=1600&h=600&fit=crop&q=85"
          alt="Eyewear lifestyle"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#111]/75" />
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-white text-5xl lg:text-7xl font-light mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Your Perfect Vision <br />
              <em className="text-[#A8BDB2]">Awaits You</em>
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
              Book a comprehensive eye test today and discover the world in stunning clarity.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <button
                onClick={() => setActiveSection?.('contact')}
                className="px-10 py-4 bg-[#A8BDB2] text-[#111] font-semibold text-sm tracking-wide rounded-full hover:bg-white transition-all duration-300 shadow-lg"
              >
                Book Appointment
              </button>
              <button
                onClick={() => setActiveSection?.('products')}
                className="px-10 py-4 border border-white/60 text-white font-medium text-sm tracking-wide rounded-full hover:bg-white/10 transition-all duration-300"
              >
                View Collection
              </button>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
