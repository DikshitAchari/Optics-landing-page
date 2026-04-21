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
                  <h3
                    className="text-white text-2xl font-light mb-1"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {col.title}
                  </h3>
                  <p className="text-white/70 text-sm mb-3">{col.count}</p>
                  <p className="text-white/60 text-xs">{col.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Why Choose Us</span>
            <h2
              className="mt-2 text-5xl lg:text-6xl font-light text-[#111] leading-tight"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Excellence in Every Detail
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-[#F5F5F0] hover:bg-[#E5E5E5] transition-colors"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-[#111] font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-[#666] text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Testimonials</span>
            <h2
              className="mt-2 text-5xl lg:text-6xl font-light text-[#111] leading-tight"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              What Our Customers Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-[#111] font-semibold text-sm">{t.name}</h4>
                    <p className="text-[#888] text-xs">{t.location}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-500">★</span>
                  ))}
                </div>
                <p className="text-[#666] text-sm leading-relaxed">{t.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
