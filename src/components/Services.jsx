import { motion } from 'framer-motion'
import { HiOutlineSearch, HiOutlineShare, HiOutlineCode, HiOutlineColorSwatch, HiOutlineCash, HiOutlineMail } from 'react-icons/hi'
import AnimatedSection from './AnimatedSection'

const services = [
  {
    icon: HiOutlineSearch,
    title: 'SEO Optimization',
    description: 'Dominate search rankings with data-driven SEO strategies that drive organic traffic and boost visibility.',
    gradient: 'from-accent-1 to-accent-2',
  },
  {
    icon: HiOutlineShare,
    title: 'Social Media Marketing',
    description: 'Build engaging social campaigns that grow your audience, increase brand awareness, and drive conversions.',
    gradient: 'from-accent-2 to-pink-500',
  },
  {
    icon: HiOutlineCode,
    title: 'Web Development',
    description: 'Custom web experiences built with cutting-edge tech, optimized for performance and conversion.',
    gradient: 'from-accent-3 to-accent-4',
  },
  {
    icon: HiOutlineColorSwatch,
    title: 'Branding & Identity',
    description: 'Strategic brand development that sets you apart, from visual identity to brand voice and positioning.',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: HiOutlineCash,
    title: 'Paid Advertising',
    description: 'ROI-driven ad campaigns across Google, Meta, LinkedIn that maximize spend and minimize CPA.',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: HiOutlineMail,
    title: 'Email Marketing',
    description: 'High-converting email sequences that nurture leads, retain customers, and drive recurring revenue.',
    gradient: 'from-emerald-400 to-teal-500',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs sm:text-sm text-accent-1 uppercase tracking-[0.2em] font-medium">
            What We Do
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            Full-Service{' '}
            <span className="text-gradient">Digital Marketing</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            From strategy to execution, we provide end-to-end marketing solutions that deliver measurable results.
          </p>
        </AnimatedSection>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group relative p-6 sm:p-8 rounded-2xl glass glass-hover cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.gradient} p-2.5 mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <service.icon className="w-full h-full text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                {service.description}
              </p>
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${service.gradient} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
