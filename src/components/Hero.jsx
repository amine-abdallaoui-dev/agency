import { motion } from 'framer-motion'
import { HiArrowRight, HiPlay } from 'react-icons/hi'
import { FiBarChart2, FiTrendingUp, FiUsers } from 'react-icons/fi'

const trustedLogos = [
  'Google', 'Microsoft', 'Amazon', 'Meta', 'Spotify', 'Stripe'
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-accent-1/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-accent-2/20 rounded-full blur-3xl animate-blob-2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-3/10 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-gray-300 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for new projects
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
            >
              We Build{' '}
              <span className="text-gradient animate-gradient-shift">
                Digital
              </span>{' '}
              Experiences That{' '}
              <span className="text-gradient-2 animate-gradient-shift">
                Dominate
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-gray-400 max-w-xl leading-relaxed"
            >
              We partner with ambitious brands to create digital products and marketing strategies that drive real business growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.a
                href="#contact"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white font-medium bg-gradient-to-r from-accent-1 to-accent-2 relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Project
                  <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
              </motion.a>

              <motion.a
                href="#portfolio"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white font-medium glass glass-hover"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <HiPlay className="text-accent-1" />
                View Our Work
              </motion.a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex flex-wrap gap-8"
            >
              {[
                { icon: FiBarChart2, value: '$28M+', label: 'Revenue Generated' },
                { icon: FiUsers, value: '150+', label: 'Clients Served' },
                { icon: FiTrendingUp, value: '98%', label: 'Success Rate' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg glass flex items-center justify-center text-accent-1">
                    <stat.icon size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Floating dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl shadow-accent-1/10">
                <div className="p-1">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <div className="ml-4 text-xs text-gray-500">dashboard.agency.com</div>
                  </div>
                  <div className="p-6 space-y-4">
                    {/* Chart bars */}
                    <div className="flex items-end gap-3 h-32">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 0.5, delay: i * 0.05 + 0.5 }}
                          className="flex-1 rounded-t-lg bg-gradient-to-t from-accent-1 to-accent-2 opacity-80 hover:opacity-100 transition-opacity"
                        />
                      ))}
                    </div>
                    {/* Data rows */}
                    <div className="space-y-3">
                      {[
                        { label: 'Organic Traffic', value: '+156%', color: 'from-green-400 to-emerald-500' },
                        { label: 'Conversion Rate', value: '+89%', color: 'from-accent-1 to-accent-2' },
                        { label: 'ROI', value: '+320%', color: 'from-accent-3 to-accent-4' },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                          <span className="text-sm text-gray-400">{item.label}</span>
                          <div className="flex items-center gap-3">
                            <div className={`w-20 h-1.5 rounded-full bg-gradient-to-r ${item.color} opacity-50`} />
                            <span className={`text-sm font-semibold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                              {item.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* Glow behind dashboard */}
              <div className="absolute -inset-4 bg-gradient-to-r from-accent-1/20 to-accent-2/20 rounded-3xl blur-2xl -z-10" />
            </motion.div>
          </motion.div>
        </div>

        {/* Trusted companies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 sm:mt-24"
        >
          <p className="text-center text-xs sm:text-sm text-gray-600 uppercase tracking-widest mb-6">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 opacity-40 hover:opacity-60 transition-opacity">
            {trustedLogos.map((name) => (
              <motion.span
                key={name}
                className="text-lg sm:text-xl font-bold text-gray-500 tracking-tight"
                whileHover={{ scale: 1.1, color: '#fff' }}
              >
                {name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
