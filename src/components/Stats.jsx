import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { HiOutlineBriefcase, HiOutlineUserGroup, HiOutlineChartBar, HiOutlineGlobe } from 'react-icons/hi'

const stats = [
  { icon: HiOutlineBriefcase, value: 28400000, prefix: '$', suffix: '+', label: 'Revenue Generated', decimals: 0 },
  { icon: HiOutlineUserGroup, value: 150, prefix: '', suffix: '+', label: 'Clients Served', decimals: 0 },
  { icon: HiOutlineChartBar, value: 98, prefix: '', suffix: '%', label: 'Campaign Success Rate', decimals: 0 },
  { icon: HiOutlineGlobe, value: 24, prefix: '', suffix: '+', label: 'Countries Reached', decimals: 0 },
]

function Counter({ value, prefix, suffix, decimals }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const step = Math.max(1, Math.floor(value / (duration / 16)))
    const timer = setInterval(() => {
      start += step
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, value])

  const format = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(decimals) + 'K'
    return num.toLocaleString()
  }

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{format(count)}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-1/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -5 }}
              className="relative p-6 sm:p-8 rounded-2xl glass glass-hover text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-1 to-accent-2 p-2.5 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="w-full h-full text-white" />
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                <Counter {...stat} />
              </div>
              <div className="text-sm sm:text-base text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
