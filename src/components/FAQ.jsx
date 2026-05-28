import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown } from 'react-icons/hi'
import AnimatedSection from './AnimatedSection'

const faqs = [
  {
    question: 'What makes your agency different from others?',
    answer: 'We combine data-driven strategy with creative excellence. Every decision is backed by research and analytics, while our design thinking ensures the result is beautiful and engaging. We don\'t just deliver projects — we deliver growth.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Timelines vary based on scope and complexity. A typical website project takes 6-12 weeks, while full marketing campaigns run monthly with quarterly strategic reviews. We\'ll provide a detailed timeline during our initial consultation.',
  },
  {
    question: 'What is your pricing model?',
    answer: 'We offer both project-based and retainer pricing. Our monthly retainers start at $2,999/month, while larger enterprise engagements are custom-quoted based on scope. Every engagement includes a 14-day trial period to ensure we\'re the right fit.',
  },
  {
    question: 'How do you measure success?',
    answer: 'We define clear KPIs at the start of every engagement — whether it\'s organic traffic growth, conversion rates, ROI, or brand awareness metrics. You\'ll have access to a real-time dashboard showing progress against these goals.',
  },
  {
    question: 'Do you work with international clients?',
    answer: 'Absolutely. Our team is distributed across 12 countries and we\'ve worked with clients in over 24 countries. Time zone differences are never an issue — we adapt our workflow to ensure seamless communication.',
  },
  {
    question: 'What industries do you specialize in?',
    answer: 'We\'ve worked across SaaS, fintech, e-commerce, healthcare, and consumer goods. Our methodology is industry-agnostic, but we bring deep expertise in B2B and B2C digital growth strategies.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 to-dark-900" />
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs sm:text-sm text-accent-1 uppercase tracking-[0.2em] font-medium">
            FAQ
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            Frequently Asked{' '}
            <span className="text-gradient">Questions</span>
          </h2>
        </AnimatedSection>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <AnimatedSection key={i} delay={i * 0.05}>
              <motion.div
                className={`rounded-xl overflow-hidden transition-all duration-300 ${
                  openIndex === i ? 'glass border border-accent-1/20' : 'glass border border-white/5'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
                >
                  <span className="text-sm sm:text-base font-medium text-white pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center"
                  >
                    <HiChevronDown size={16} className="text-gray-400" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
