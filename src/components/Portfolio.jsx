import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import AnimatedSection from './AnimatedSection'

const categories = ['All', 'Web Design', 'Marketing', 'Branding', 'Development']

const projects = [
  {
    title: 'NovaTech SaaS Platform',
    category: 'Web Design',
    description: 'Full redesign of their B2B platform resulting in 240% increase in conversions.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    gradient: 'from-accent-1 to-accent-2',
    tags: ['UI/UX', 'React', 'Dashboard'],
  },
  {
    title: 'Velora Fashion Campaign',
    category: 'Marketing',
    description: 'Social media campaign that generated $2.3M in attributed revenue.',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80',
    gradient: 'from-accent-2 to-pink-500',
    tags: ['Social Media', 'Strategy'],
  },
  {
    title: 'Artisan Coffee Co.',
    category: 'Branding',
    description: 'Complete brand identity overhaul for a premium coffee chain.',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80',
    gradient: 'from-amber-500 to-orange-500',
    tags: ['Branding', 'Packaging'],
  },
  {
    title: 'Quantum Finance App',
    category: 'Development',
    description: 'Built a fintech app handling $50M+ in monthly transactions.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    gradient: 'from-accent-3 to-accent-4',
    tags: ['Full-Stack', 'Fintech'],
  },
  {
    title: 'GreenLeaf Eco Brand',
    category: 'Branding',
    description: 'Sustainable brand strategy and visual identity for an eco-startup.',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80',
    gradient: 'from-emerald-400 to-teal-500',
    tags: ['Branding', 'Strategy'],
  },
  {
    title: 'StreamLine Dashboard',
    category: 'Web Design',
    description: 'Analytics dashboard redesign improving user retention by 67%.',
    image: 'https://images.unsplash.com/photo-1517292987719-0369a794ec0f?w=600&q=80',
    gradient: 'from-accent-1 to-accent-2',
    tags: ['UI/UX', 'Dashboard', 'Analytics'],
  },
]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="portfolio" className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs sm:text-sm text-accent-1 uppercase tracking-[0.2em] font-medium">
            Our Work
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            Case Studies &{' '}
            <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            Real projects, real results. See how we've helped businesses transform their digital presence.
          </p>
        </AnimatedSection>

        {/* Filter */}
        <AnimatedSection delay={0.1} className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-accent-1 to-accent-2 text-white'
                  : 'glass text-gray-400 hover:text-white hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </AnimatedSection>

        {/* Projects grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative rounded-2xl overflow-hidden glass border border-white/5 cursor-pointer"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none" />

                  {/* Category badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium glass text-gray-300">
                    {project.category}
                  </span>

                  {/* External link */}
                  <motion.div
                    className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ scale: 1.1 }}
                  >
                    <FiExternalLink size={14} className="text-white" />
                  </motion.div>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-1 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs bg-white/5 text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom gradient line */}
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${project.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
