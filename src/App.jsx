import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Stats from './components/Stats'
import Portfolio from './components/Portfolio'
import Testimonials from './components/Testimonials'
import Process from './components/Process'
import Pricing from './components/Pricing'
import Team from './components/Team'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] bg-dark-900 flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-4xl font-bold mb-4"
        >
          <span className="text-gradient">Agency</span>
        </motion.div>
        <motion.div
          animate={{ width: [0, 120, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-0.5 bg-gradient-to-r from-accent-1 to-accent-2 rounded-full mx-auto"
        />
      </motion.div>
    </motion.div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="min-h-screen bg-dark-900 text-white overflow-x-hidden"
        >
          {/* Background effects */}
          <div className="fixed inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-grid opacity-[0.015]" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-1/10 rounded-full blur-[150px] animate-pulse-glow" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-2/10 rounded-full blur-[150px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
          </div>

          <Navbar />
          <Hero />
          <Services />
          <Stats />
          <Portfolio />
          <Testimonials />
          <Process />
          <Pricing />
          <Team />
          <FAQ />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </>
  )
}
