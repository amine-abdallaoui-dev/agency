import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiStar, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import AnimatedSection from './AnimatedSection'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO, NovaTech',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    content: 'Working with this agency was a game-changer. Our revenue increased by 340% in just 6 months. Their strategic approach and execution are unmatched.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'CMO, Quantum Finance',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    content: 'The team delivered beyond our expectations. Our conversion rate tripled, and the user experience they created is absolutely world-class.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Founder, Velora',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    content: 'Absolutely phenomenal work. They took our brand from zero to industry leader in under a year. The ROI has been incredible.',
    rating: 5,
  },
  {
    name: 'David Kim',
    role: 'Director, StreamLine',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    content: "Their data-driven approach to marketing is what sets them apart. Every campaign is optimized for maximum impact. Can't recommend them enough.",
    rating: 5,
  },
  {
    name: 'Lisa Thompson',
    role: 'VP Marketing, GreenLeaf',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    content: "They didn't just build us a website — they built us a growth engine. Our organic traffic has grown 500% since launch.",
    rating: 5,
  },
]

export default function Testimonials() {
  const [[page, direction], setPage] = useState([0, 0])

  const paginate = (newDirection) => {
    const next = page + newDirection
    const max = testimonials.length - 1
    if (next < 0) setPage([max, newDirection])
    else if (next > max) setPage([0, newDirection])
    else setPage([next, newDirection])
  }

  const variants = {
    enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
  }

  const current = testimonials[page]

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 to-dark-900" />
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-2/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs sm:text-sm text-accent-1 uppercase tracking-[0.2em] font-medium">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            What Our{' '}
            <span className="text-gradient">Clients Say</span>
          </h2>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[280px] sm:min-h-[220px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full"
              >
                <div className="glass rounded-2xl p-8 sm:p-10 border border-white/5 text-center">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <HiStar className="text-yellow-400 w-5 h-5" />
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-lg sm:text-xl md:text-2xl text-gray-200 leading-relaxed italic mb-8">
                    "{current.content}"
                  </p>

                  <div className="flex items-center justify-center gap-4">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-accent-1/50"
                    />
                    <div className="text-left">
                      <div className="font-semibold text-white">{current.name}</div>
                      <div className="text-sm text-gray-400">{current.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="absolute -left-4 sm:left-0 top-1/2 -translate-y-1/2 hidden sm:block">
              <motion.button
                onClick={() => { setPage(([p,]) => { const next = p - 1; return [next < 0 ? testimonials.length - 1 : next, -1] }) }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <HiChevronLeft size={20} />
              </motion.button>
            </div>
            <div className="absolute -right-4 sm:right-0 top-1/2 -translate-y-1/2 hidden sm:block">
              <motion.button
                onClick={() => { setPage(([p,]) => { const next = p + 1; return [next >= testimonials.length ? 0 : next, 1] }) }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <HiChevronRight size={20} />
              </motion.button>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setPage([i, i > page ? 1 : -1])}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === page ? 'w-8 bg-accent-1' : 'bg-white/20'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
