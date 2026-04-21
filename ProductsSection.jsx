'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const eyewearImgs = [
  'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=400&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1483181994823-16d67a99b1f4?w=400&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=400&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1548036161-2edb76e890e1?w=400&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1583394293214-b85e29ad23f6?w=400&h=400&fit=crop&q=80',
]

const products = [
  { id:1,  name:'Navigator Pro',     brand:'Ray-Ban',  rating:4.9, type:'singlev',     tag:'Best Seller', img: eyewearImgs[0] },
  { id:2,  name:'Urban Square',      brand:'Titan',    rating:4.7, type:'bluecut',     tag:'New',         img: eyewearImgs[1] },
  { id:3,  name:'Classic Wayfarer',  brand:'Ray-Ban',  rating:4.8, type:'progressive', tag:'',            img: eyewearImgs[2] },
  { id:4,  name:'Metro Round',       brand:'Fastrack', rating:4.6, type:'singlev',     tag:'',            img: eyewearImgs[3] },
  { id:5,  name:'Chic Cat-Eye',      brand:'Vogue',    rating:4.9, type:'transition',  tag:'Trending',    img: eyewearImgs[4] },
  { id:6,  name:'Blossom Round',     brand:'Lenskart', rating:4.7, type:'progressive', tag:'',            img: eyewearImgs[5] },
  { id:7,  name:'Elegance Oval',     brand:'Vogue',    rating:4.8, type:'bluecut',     tag:'New',         img: eyewearImgs[6] },
  { id:8,  name:'Botanica Frame',    brand:'Carrera',  rating:4.5, type:'singlev',     tag:'',            img: eyewearImgs[7] },
  { id:9,  name:'Sprout Round',      brand:'Titan',    rating:4.9, type:'singlev',     tag:'Safe & Flexible', img: eyewearImgs[8] },
  { id:10, name:'Junior Square',     brand:'Fastrack', rating:4.7, type:'bluecut',     tag:'',            img: eyewearImgs[0] },
  { id:11, name:'Playful Wayfarer',  brand:'Lenskart', rating:4.8, type:'singlev',     tag:'New',         img: eyewearImgs[1] },
  { id:12, name:'Coastal Aviator',   brand:'Ray-Ban',  rating:5.0, type:'singlev',     tag:'UV400',       img: eyewearImgs[2] },
  { id:13, name:'Beach Shield',      brand:'Oakley',   rating:4.8, type:'singlev',     tag:'Sport',       img: eyewearImgs[3] },
  { id:14, name:'Goa Sunset',        brand:'Fastrack', rating:4.7, type:'singlev',     tag:'Polarized',   img: eyewearImgs[4] },
  { id:15, name:'Retro Round',       brand:'Carrera',  rating:4.6, type:'singlev',     tag:'',            img: eyewearImgs[5] },
  { id:16, name:'Corporate Clear',   brand:'Titan',    rating:4.7, type:'bluecut',     tag:'',            img: eyewearImgs[6] },
  { id:17, name:'Dusk Gradient',     brand:'Vogue',    rating:4.9, type:'transition',  tag:'Trending',    img: eyewearImgs[7] },
  { id:18, name:'Heritage Oval',     brand:'Ray-Ban',  rating:4.8, type:'progressive', tag:'',            img: eyewearImgs[8] },
]

const filters = [
  { key: 'all',         label: 'All Lenses' },
  { key: 'bluecut',     label: 'Blue-Cut' },
  { key: 'progressive', label: 'Progressive' },
  { key: 'transition',  label: 'Transition' },
  { key: 'singlev',     label: 'Single Vision' },
]

const tagColors = {
  'Best Seller':    'bg-[#111] text-white',
  'New':            'bg-[#A8BDB2] text-[#111]',
  'Trending':       'bg-amber-500 text-white',
  'Safe & Flexible':'bg-green-600 text-white',
  'UV400':          'bg-blue-600 text-white',
  'Sport':          'bg-orange-500 text-white',
  'Polarized':      'bg-purple-600 text-white',
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map(s => (
        <svg key={s} width="12" height="12" viewBox="0 0 12 12" fill={s <= Math.round(rating) ? '#d4a017' : '#ddd'}>
          <path d="M6 1l1.3 3.9H12L8.5 7.1l1.3 3.9L6 9l-3.8 2 1.3-3.9L0 4.9h4.7z"/>
        </svg>
      ))}
      <span className="text-[#888] text-xs ml-1">{rating}</span>
    </div>
  )
}

export default function ProductsSection() {
  const [active, setActive] = useState('all')
  const [enquired, setEnquired] = useState(null)

  const filtered = active === 'all' ? products : products.filter(p => p.type === active)

  return (
    <div className="bg-[#F5F5F0] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-[#A8BDB2] text-sm tracking-[0.2em] uppercase font-medium">Curated for You</span>
          <h1
            className="mt-2 text-6xl font-light text-[#111]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Our Collection
          </h1>
          <p className="text-[#666] mt-3 max-w-lg mx-auto">
            Explore 500+ frames from 50+ premium brands. Every pair crafted for comfort, clarity, and style.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === f.key
                  ? 'bg-[#111] text-white shadow-md'
                  : 'bg-white text-[#555] border border-[#E5E5E5] hover:border-[#A8BDB2] hover:text-[#111]'
              }`}
            >
              {f.label}
              {active === f.key && (
                <span className="ml-2 text-[#A8BDB2] text-xs">
                  {active === 'all' ? products.length : products.filter(p => p.type === active).length}
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: '200px' }}>
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {product.tag && (
                    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide ${tagColors[product.tag] || 'bg-[#111] text-white'}`}>
                      {product.tag}
                    </span>
                  )}
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="text-[#A8BDB2] text-[10px] tracking-widest uppercase font-medium mb-1">
                    {product.brand}
                  </div>
                  <h3 className="text-[#111] font-semibold text-sm leading-snug mb-2">
                    {product.name}
                  </h3>
                  <StarRating rating={product.rating} />

                  {/* Lens type badge */}
                  <div className="mt-2 mb-3">
                    <span className="px-2 py-0.5 bg-[#F5F5F0] text-[#888] text-[10px] rounded-md capitalize">
                      {product.type === 'singlev' ? 'Single Vision'
                        : product.type === 'bluecut' ? 'Blue-Cut'
                        : product.type === 'progressive' ? 'Progressive'
                        : 'Transition'}
                    </span>
                  </div>

                  <button
                    onClick={() => setEnquired(product.id)}
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                      enquired === product.id
                        ? 'bg-[#A8BDB2] text-[#111]'
                        : 'bg-[#111] text-white hover:bg-[#333]'
                    }`}
                  >
                    {enquired === product.id ? '✓ Enquiry Sent' : 'Enquire Now'}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Results count */}
        <div className="text-center mt-8 text-[#888] text-sm">
          Showing {filtered.length} of {products.length} products
        </div>
      </div>
    </div>
  )
}
