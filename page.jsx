'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import HomeSection from '@/components/sections/HomeSection'
import AboutSection from '@/components/sections/AboutSection'
import ProductsSection from '@/components/sections/ProductsSection'
import ServicesSection from '@/components/sections/ServicesSection'
import StoresSection from '@/components/sections/StoresSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/Footer'

const sectionVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, y: -30, transition: { duration: 0.35, ease: [0.55, 0, 1, 0.45] } },
}

export default function Home() {
  const [activeSection, setActiveSection] = useState('home')

  const renderSection = () => {
    switch (activeSection) {
      case 'home':    return <HomeSection setActiveSection={setActiveSection} />
      case 'about':   return <AboutSection />
      case 'products':return <ProductsSection />
      case 'services':return <ServicesSection />
      case 'stores':  return <StoresSection />
      case 'contact': return <ContactSection />
      default:        return <HomeSection setActiveSection={setActiveSection} />
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F5F0]">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Hero only on Home */}
      <AnimatePresence>
        {activeSection === 'home' && (
          <motion.div
            key="hero-block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.5 } }}
            exit={{ opacity: 0, y: -40, transition: { duration: 0.4 } }}
          >
            <Hero setActiveSection={setActiveSection} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Section */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          variants={sectionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>

      <Footer setActiveSection={setActiveSection} />
    </main>
  )
}
