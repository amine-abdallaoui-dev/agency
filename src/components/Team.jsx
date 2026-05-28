import { motion } from 'framer-motion'
import { FiTwitter, FiLinkedin, FiDribbble } from 'react-icons/fi'
import AnimatedSection from './AnimatedSection'

const team = [
  {
    name: 'Alexandra Reed',
    role: 'CEO & Founder',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    gradient: 'from-accent-1 to-accent-2',
  },
  {
    name: 'James Mitchell',
    role: 'Creative Director',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    gradient: 'from-accent-2 to-pink-500',
  },
  {
    name: 'Sofia Martinez',
    role: 'Head of Strategy',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    gradient: 'from-accent-3 to-accent-4',
  },
  {
    name: 'Michael Park',
    role: 'Lead Developer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    gradient: 'from-amber-500 to-orange-500',
  },
]

const socials = [FiTwitter, FiLinkedin, FiDribbble]

export default function Team() {
  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-2/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs sm:text-sm text-accent-1 uppercase tracking-[0.2em] font-medium">
            Our Team
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            Meet The{' '}
            <span className="text-gradient">Visionaries</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            A diverse team of strategists, creatives, and technologists passionate about building exceptional brands.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="group text-center p-6 rounded-2xl glass glass-hover"
              >
                <div className="relative w-24 h-24 mx-auto mb-5">
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${member.gradient} p-0.5`}>
                    <div className="w-full h-full rounded-full bg-dark-800 overflow-hidden">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  {/* Glow */}
                  <div className={`absolute -inset-2 bg-gradient-to-r ${member.gradient} rounded-full opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-500`} />
                </div>

                <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{member.role}</p>

                <div className="flex justify-center gap-2">
                  {socials.map((Icon, idx) => (
                    <motion.a
                      key={idx}
                      href="#"
                      className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all"
                      whileHover={{ scale: 1.2, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Icon size={14} />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
