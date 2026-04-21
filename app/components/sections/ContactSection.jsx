'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

const faqs = [
  {
    q: 'How do I book an eye test appointment?',
    a: 'You can book by calling us, filling out the contact form, or simply walking in. We recommend booking in advance, especially on weekends.',
  },
  {
    q: 'How long does a full eye examination take?',
    a: 'A comprehensive computerized eye test typically takes 30–45 minutes including the automated refraction and consultation.',
  },
  {
    q: 'Is the eye test free of cost?',
    a: 'Yes! Eye testing is free when you purchase eyewear. For standalone tests, a nominal fee applies, fully redeemable against any purchase.',
  },
  {
    q: 'How long does it take to get my glasses ready?',
    a: 'Standard lenses are ready within 24–48 hours. Progressive lenses take 3–5 working days. Express 4-hour service available for select lens types.',
  },
]

const contactInfo = [
  {
    store: 'North Goa Store',
    address: 'Shop 12, Mapusa Market Complex',
    phone: '+91 98765 43210',
    email: 'northgoa@highendeyesight.com',
  },
  {
    store: 'South Goa Store',
    address: 'Margao Commercial Centre',
    phone: '+91 98765 43211',
    email: 'southgoa@highendeyesight.com',
  },
]

export default function ContactSection() {
  const [openFaq, setOpenFaq]   = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', store: '', service: '', date: '', message: ''
  })

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-[#F5F5F0] pt-28 pb-20">

      {/* Hero Banner */}
      <div className="relative h-[300px] overflow-hidden mb-16">
        <img
          src="https://images.unsplash.com/photo-1590735213920-68192a60f84e?w=1600&h=500&fit=crop&q=85"
          alt="Contact us"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#111]/65" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.25em] uppercase">We're Here For You</span>
            <h1
              className="text-white text-6xl font-light mt-2"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Get In Touch
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-5 gap-12">

          {/* Left: Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2
                className="text-4xl font-light text-[#111] mb-8"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Contact Information
              </h2>

              {contactInfo.map((c, i) => (
                <div key={c.store} className="bg-white rounded-2xl p-6 mb-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#A8BDB2]" />
                    <span className="font-semibold text-[#111] text-sm tracking-wide">{c.store}</span>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3 text-[#555]">
                      <span className="text-[#A8BDB2] mt-0.5">📍</span>
                      <span>{c.address}, Goa</span>
                    </div>
                    <div className="flex items-center gap-3 text-[#555]">
                      <span className="text-[#A8BDB2]">📞</span>
                      <a href={`tel:${c.phone.replace(/\s/g,'')}`} className="hover:text-[#111] transition-colors font-medium">
                        {c.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-[#555]">
                      <span className="text-[#A8BDB2]">✉️</span>
                      <a href={`mailto:${c.email}`} className="hover:text-[#111] transition-colors">
                        {c.email}
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-[#111] rounded-2xl p-6 text-white">
                <div className="text-[#A8BDB2] text-sm font-medium mb-1">General Enquiries</div>
                <div className="font-medium">info@highendeyesight.com</div>
                <div className="text-white/50 text-xs mt-1">We reply within 24 hours</div>
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-16 h-16 bg-[#A8BDB2]/20 rounded-full flex items-center justify-center mx-auto mb-5">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M6 14L11 19L22 8" stroke="#A8BDB2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3
                    className="text-3xl font-light text-[#111] mb-2"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    Message Received!
                  </h3>
                  <p className="text-[#666]">We'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 bg-[#111] text-white rounded-full text-sm hover:bg-[#333] transition-colors"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2
                    className="text-4xl font-light text-[#111] mb-2"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    Book an Appointment
                  </h2>
                  <p className="text-[#888] text-sm mb-8">Fill out the form and we'll confirm your slot within a few hours.</p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-medium text-[#888] uppercase tracking-wide mb-1.5">Full Name *</label>
                        <input
                          name="name" required value={form.name} onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 bg-[#F5F5F0] border border-transparent rounded-xl text-sm text-[#111] placeholder-[#bbb] focus:outline-none focus:border-[#A8BDB2] focus:bg-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#888] uppercase tracking-wide mb-1.5">Phone Number *</label>
                        <input
                          name="phone" required value={form.phone} onChange={handleChange}
                          placeholder="+91 00000 00000"
                          className="w-full px-4 py-3 bg-[#F5F5F0] border border-transparent rounded-xl text-sm text-[#111] placeholder-[#bbb] focus:outline-none focus:border-[#A8BDB2] focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#888] uppercase tracking-wide mb-1.5">Email Address</label>
                      <input
                        name="email" type="email" value={form.email} onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-[#F5F5F0] border border-transparent rounded-xl text-sm text-[#111] placeholder-[#bbb] focus:outline-none focus:border-[#A8BDB2] focus:bg-white transition-all"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-medium text-[#888] uppercase tracking-wide mb-1.5">Preferred Store</label>
                        <select
                          name="store" value={form.store} onChange={handleChange}
                          className="w-full px-4 py-3 bg-[#F5F5F0] border border-transparent rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#A8BDB2] focus:bg-white transition-all"
                        >
                          <option value="">Select a store</option>
                          <option value="North Goa">North Goa</option>
                          <option value="South Goa">South Goa</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#888] uppercase tracking-wide mb-1.5">Service</label>
                        <select
                          name="service" value={form.service} onChange={handleChange}
                          className="w-full px-4 py-3 bg-[#F5F5F0] border border-transparent rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#A8BDB2] focus:bg-white transition-all"
                        >
                          <option value="">Select service</option>
                          <option value="Eye Testing">Eye Testing</option>
                          <option value="Contact Lens">Contact Lens</option>
                          <option value="Frame Styling">Frame Styling</option>
                          <option value="Repairs">Repairs</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#888] uppercase tracking-wide mb-1.5">Preferred Date</label>
                      <input
                        name="date" type="date" value={form.date} onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F5F5F0] border border-transparent rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#A8BDB2] focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#888] uppercase tracking-wide mb-1.5">Message</label>
                      <textarea
                        name="message" value={form.message} onChange={handleChange}
                        placeholder="Any specific questions or requirements?"
                        rows="4"
                        className="w-full px-4 py-3 bg-[#F5F5F0] border border-transparent rounded-xl text-sm text-[#111] placeholder-[#bbb] focus:outline-none focus:border-[#A8BDB2] focus:bg-white transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#111] text-white font-semibold text-sm rounded-full hover:bg-[#333] transition-colors"
                    >
                      Send Appointment Request
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Got Questions?</span>
            <h2
              className="mt-2 text-5xl font-light text-[#111]"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#F5F5F0] transition-colors text-left"
                >
                  <span className="font-semibold text-[#111] text-sm">{faq.q}</span>
                  <svg
                    width="16" height="16" viewBox="0 0 16 16" fill="none"
                    className={`transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                  >
                    <path d="M4 6L8 10L12 6" stroke="#A8BDB2" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 py-4 bg-[#F5F5F0] text-[#666] text-sm leading-relaxed border-t border-[#E5E5E5]">
                    {faq.a}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
