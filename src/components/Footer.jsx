import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'
import { FiTwitter, FiLinkedin, FiInstagram, FiDribbble, FiGithub } from 'react-icons/fi'

const footerLinks = [
  {
    title: 'Services',
    links: ['SEO Optimization', 'Social Media', 'Web Development', 'Branding', 'Paid Ads', 'Email Marketing'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Our Work', 'Careers', 'Blog', 'Press Kit'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Contact', 'Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  },
]

const socials = [
  { icon: FiTwitter, href: '#' },
  { icon: FiLinkedin, href: '#' },
  { icon: FiInstagram, href: '#' },
  { icon: FiDribbble, href: '#' },
  { icon: FiGithub, href: '#' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-dark-900">
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-white/5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <motion.a
              href="#"
              className="text-2xl font-bold inline-block mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-gradient">Agency</span>
            </motion.a>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed mb-6">
              We help ambitious brands build exceptional digital experiences that drive real business growth.
            </p>

            {/* Newsletter */}
            <div className="max-w-sm">
              <label className="text-sm text-gray-400 mb-3 block">Subscribe to our newsletter</label>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-accent-1 transition-colors"
                />
                <motion.button
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-accent-1 to-accent-2 text-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <HiArrowRight size={16} />
                </motion.button>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              {socials.map((social) => (
                <motion.a
                  key={social.href}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-sm text-gray-500 hover:text-white transition-colors"
                      whileHover={{ x: 3 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} Agency. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
