import { motion } from 'framer-motion'
import { HiOutlineLightBulb, HiOutlineChartBar, HiOutlineCode, HiOutlineTrendingUp } from 'react-icons/hi'
import AnimatedSection from './AnimatedSection'

const steps = [
  {
    icon: HiOutlineLightBulb,
    title: 'Discovery',
    subtitle: '01',
    description: 'We dive deep into your business, audience, and competition to uncover growth opportunities.',
    gradient: 'from-accent-1 to-accent-2',
  },
  {
    icon: HiOutlineChartBar,
    title: 'Strategy',
    subtitle: '02',
    description: 'Data-driven roadmap built on insights, designed to hit your specific business goals.',
    gradient: 'from-accent-2 to-pink-500',
  },
  {
    icon: HiOutlineCode,
    title: 'Execution',
    subtitle: '03',
    description: 'World-class design and development team brings the strategy to life with precision.',
    gradient: 'from-accent-3 to-accent-4',
  },
  {
    icon: HiOutlineTrendingUp,
    title: 'Growth',
    subtitle: '04',
    description: 'Continuous optimization and scaling based on real-time data and performance metrics.',
    gradient: 'from-emerald-400 to-teal-500',
  },
]

export default function Process() {
  return (
    <section id="process" className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs sm:text-sm text-accent-1 uppercase tracking-[0.2em] font-medium">
            Our Process
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            How We{' '}
            <span className="text-gradient">Deliver Results</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            A proven methodology that transforms ambitious goals into measurable outcomes.
          </p>
        </AnimatedSection>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-accent-1 via-accent-2 to-accent-4 opacity-20" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <AnimatedSection key={step.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative group p-6 sm:p-8 rounded-2xl glass glass-hover text-center"
                >
                  {/* Step number */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold bg-dark-800 border border-white/10 text-gray-400">
                    Step {step.subtitle}
                  </div>

                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${step.gradient} p-3 mx-auto mt-2 mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <step.icon className="w-full h-full text-white" />
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>

                  {/* Connecting line dot (desktop) */}
                  <div className="hidden lg:block absolute -bottom-8 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent-1/50 group-hover:bg-accent-1 transition-colors" />
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
