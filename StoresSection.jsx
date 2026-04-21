'use client'
import { motion } from 'framer-motion'

const stores = [
  {
    id: 'north',
    name: 'North Goa Store',
    address: 'Shop 12, Mapusa Market Complex',
    city: 'Mapusa, North Goa — 403 507',
    phone: '+91 98765 43210',
    email: 'northgoa@highendeyesight.com',
    hours: [
      { day: 'Monday – Friday', time: '9:30 AM – 8:00 PM' },
      { day: 'Saturday',        time: '9:00 AM – 8:30 PM' },
      { day: 'Sunday',          time: '10:30 AM – 6:00 PM' },
    ],
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&h=500&fit=crop&q=85',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3839.684791895219!2d73.98063!3d15.5927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfb15dcb09264d%3A0xc42e8d9f40e14d4f!2sMapusa%2C%20Goa!5e0!3m2!1sen!2sin!4v1700000000000',
    accent: '#A8BDB2',
  },
  {
    id: 'south',
    name: 'South Goa Store',
    address: 'Margao Commercial Centre',
    city: 'Margao, South Goa — 403 601',
    phone: '+91 98765 43211',
    email: 'southgoa@highendeyesight.com',
    hours: [
      { day: 'Monday – Friday', time: '9:30 AM – 8:00 PM' },
      { day: 'Saturday',        time: '9:00 AM – 8:30 PM' },
      { day: 'Sunday',          time: '10:30 AM – 5:30 PM' },
    ],
    img: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=700&h=500&fit=crop&q=85',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3842.7905!2d74.0048!3d15.2993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfba4b3c9a18ab%3A0x4d4d1a75f0d88e11!2sMargao%2C%20Goa!5e0!3m2!1sen!2sin!4v1700000000001',
    accent: '#A8BDB2',
  },
]

export default function StoresSection() {
  return (
    <div className="bg-[#F5F5F0] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Visit Us</span>
          <h1
            className="mt-2 text-6xl font-light text-[#111]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Our Stores
          </h1>
          <p className="text-[#666] mt-3 max-w-lg mx-auto">
            Two premium locations across Goa — always close to you, always ready to serve.
          </p>
        </motion.div>

        {/* Store Cards */}
        <div className="space-y-20">
          {stores.map((store, i) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-lg ${i % 2 !== 0 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              {/* Store Image */}
              <div className="relative h-[300px] lg:h-auto">
                <img
                  src={store.img}
                  alt={store.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-transparent" />
                <div className="absolute top-6 left-6">
                  <span className="bg-[#A8BDB2] text-[#111] text-xs font-semibold px-3 py-1.5 rounded-full tracking-wide uppercase">
                    {store.id === 'north' ? 'North Goa' : 'South Goa'}
                  </span>
                </div>
              </div>

              {/* Store Info */}
              <div className="bg-white p-8 lg:p-12 flex flex-col justify-between">
                <div>
                  <h2
                    className="text-4xl font-light text-[#111] mb-1"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {store.name}
                  </h2>
                  <div className="w-12 h-[2px] bg-[#A8BDB2] mb-6" />

                  {/* Address */}
                  <div className="flex items-start gap-3 mb-5">
                    <div className="w-8 h-8 rounded-full bg-[#F5F5F0] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1C4.79 1 3 2.79 3 5c0 3.5 4 8 4 8s4-4.5 4-8c0-2.21-1.79-4-4-4z" stroke="#A8BDB2" strokeWidth="1.3"/>
                        <circle cx="7" cy="5" r="1.5" stroke="#A8BDB2" strokeWidth="1.3"/>
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-[#111] text-sm">{store.address}</div>
                      <div className="text-[#888] text-sm">{store.city}</div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-[#F5F5F0] flex items-center justify-center flex-shrink-0">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 2.5C2 2.5 3.5 1 5 3L4 5.5C5 7 7 9 8.5 10l2.5-1c2 1.5.5 3 .5 3C5.5 14.5 -.5 8.5 2 2.5z" stroke="#A8BDB2" strokeWidth="1.3"/>
                      </svg>
                    </div>
                    <a href={`tel:${store.phone.replace(/\s/g, '')}`} className="text-[#111] text-sm font-medium hover:text-[#A8BDB2] transition-colors">
                      {store.phone}
                    </a>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-8 rounded-full bg-[#F5F5F0] flex items-center justify-center flex-shrink-0">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <rect x="1" y="3" width="12" height="8" rx="1.5" stroke="#A8BDB2" strokeWidth="1.3"/>
                        <path d="M1 4.5L7 8L13 4.5" stroke="#A8BDB2" strokeWidth="1.3"/>
                      </svg>
                    </div>
                    <a href={`mailto:${store.email}`} className="text-[#111] text-sm font-medium hover:text-[#A8BDB2] transition-colors">
                      {store.email}
                    </a>
                  </div>

                  {/* Hours */}
                  <div>
                    <div className="text-[#A8BDB2] text-xs tracking-widest uppercase font-medium mb-3">Store Hours</div>
                    <div className="space-y-2">
                      {store.hours.map(h => (
                        <div key={h.day} className="flex justify-between text-sm">
                          <span className="text-[#666]">{h.day}</span>
                          <span className="text-[#111] font-medium">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={`https://maps.google.com/?q=${store.address} Goa India`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 bg-[#111] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#333] transition-colors self-start"
                >
                  Get Directions
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Maps */}
        <div className="mt-20 grid lg:grid-cols-2 gap-6">
          {stores.map(store => (
            <motion.div
              key={`map-${store.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-md"
            >
              <div className="bg-[#111] px-5 py-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#A8BDB2]" />
                <span className="text-white text-sm font-medium">{store.name}</span>
              </div>
              <iframe
                src={store.mapSrc}
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${store.name}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
