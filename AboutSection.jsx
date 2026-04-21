'use client'
import { motion } from 'framer-motion'

const timeline = [
  { year: '2009', event: 'Founded in North Goa', desc: 'Opened our first store in Mapusa with a vision to bring premium eye care to Goa.' },
  { year: '2012', event: 'Computerized Testing', desc: 'Introduced state-of-the-art computerized eye examination equipment.' },
  { year: '2015', event: '5,000 Happy Customers', desc: 'Celebrated serving over 5,000 satisfied customers across Goa.' },
  { year: '2017', event: 'South Goa Expansion', desc: 'Opened our second store in Margao to serve customers across the state.' },
  { year: '2020', event: 'Premium Brand Launch', desc: 'Expanded to 50+ premium brands including Ray-Ban, Oakley, and Carrera.' },
  { year: '2024', event: '10,000+ Customers', desc: 'Proudly serving over 10,000 happy customers, rated 4.9/5 on Google.' },
]

const team = [
  {
    name: 'Dr. Suresh Prabhu',
    role: 'Chief Optometrist & Founder',
    bio: '20+ years of clinical experience. Specialized in low vision and contact lens fitting.',
    img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=500&fit=crop&q=80',
  },
  {
    name: 'Dr. Meera Prabhu',
    role: 'Senior Optometrist',
    bio: 'Expert in pediatric optometry and progressive lens prescription.',
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&q=80',
  },
  {
    name: 'Rahul Dessai',
    role: 'Frame Styling Expert',
    bio: 'Certified fashion consultant with 10 years in luxury eyewear curation.',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop&q=80',
  },
  {
    name: 'Anjali Naik',
    role: 'Customer Care Manager',
    bio: 'Ensures every customer leaves with the perfect fit and full confidence.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&q=80',
  },
]

export default function AboutSection() {
  return (
    <div className="bg-[#F5F5F0] pt-28">

      {/* ── Hero Banner ── */}
      <div className="relative h-[380px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=600&fit=crop&q=85"
          alt="Our Store"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#111]/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.25em] uppercase">Est. 2009</span>
            <h1
              className="text-white text-6xl lg:text-7xl font-light mt-3"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Our Story
            </h1>
          </motion.div>
        </div>
      </div>

      {/* ── Story ── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">About Us</span>
              <h2
                className="mt-3 text-5xl font-light text-[#111] leading-snug mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Goa's Most Trusted <br />
                <em className="text-[#A8BDB2]">Optical Partner</em>
              </h2>
              <div className="space-y-4 text-[#555] text-base leading-relaxed">
                <p>
                  Founded in 2009 by Dr. Suresh Prabhu, High-End Eyesight was born from a simple belief: everyone deserves access to world-class eye care and stylish eyewear, right here in Goa.
                </p>
                <p>
                  What started as a single store in Mapusa has grown into Goa's most beloved optical chain, with two locations serving thousands of happy customers across North and South Goa. Our journey has been guided by unwavering commitment to precision, care, and style.
                </p>
                <p>
                  We combine the latest in optical technology — including computerized eye testing, digital lens crafting, and expert contact lens fitting — with a handpicked collection of over 50 premium international and Indian brands.
                </p>
                <p>
                  At High-End Eyesight, we don't just correct your vision. We transform the way you see the world — and the way the world sees you.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1590735213920-68192a60f84e?w=400&h=500&fit=crop&q=80"
                alt="Eye examination"
                className="rounded-2xl object-cover h-64 w-full"
              />
              <img
                src="https://images.unsplash.com/photo-1483181994823-16d67a99b1f4?w=400&h=500&fit=crop&q=80"
                alt="Eyewear collection"
                className="rounded-2xl object-cover h-64 w-full mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=400&h=300&fit=crop&q=80"
                alt="Store interior"
                className="rounded-2xl object-cover h-48 w-full"
              />
              <img
                src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=300&fit=crop&q=80"
                alt="Satisfied customer"
                className="rounded-2xl object-cover h-48 w-full mt-8"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 bg-[#111]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Our Journey</span>
            <h2
              className="mt-2 text-5xl font-light text-white"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              2009 — 2024
            </h2>
          </motion.div>

          <div className="relative">
            {/* Center line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#A8BDB2]/30" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`lg:flex items-center gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div
                      className="text-[#A8BDB2] text-5xl font-light"
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      {item.year}
                    </div>
                    <div className="text-white font-medium text-lg mt-1">{item.event}</div>
                    <div className="text-white/50 text-sm mt-1 max-w-xs ml-auto">{item.desc}</div>
                  </div>
                  {/* Dot */}
                  <div className="hidden lg:flex w-4 h-4 rounded-full bg-[#A8BDB2] flex-shrink-0 mx-auto relative z-10" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">The People</span>
            <h2
              className="mt-2 text-5xl font-light text-[#111]"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Meet Our Team
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4" style={{ height: '280px' }}>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3
                  className="text-xl font-medium text-[#111]"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {member.name}
                </h3>
                <div className="text-[#A8BDB2] text-xs tracking-wide uppercase font-medium mt-0.5">{member.role}</div>
                <p className="text-[#666] text-sm mt-2 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
