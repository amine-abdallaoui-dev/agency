import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'
import { FiTwitter, FiLinkedin, FiInstagram, FiDribbble } from 'react-icons/fi'
import AnimatedSection from './AnimatedSection'
import Toast from './Toast'

const socials = [
  { icon: FiTwitter, href: '#', label: 'Twitter' },
  { icon: FiInstagram, href: '#', label: 'Instagram' },
  { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FiDribbble, href: '#', label: 'Dribbble' },
]

export default function Contact() {
  const [toastShow, setToastShow] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setToastShow(true)
  }

  return (
    <section id="contact" className="relative py-20 sm:py-32 overflow-hidden">
      <Toast show={toastShow} onClose={() => setToastShow(false)} />
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-1/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-2/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs sm:text-sm text-accent-1 uppercase tracking-[0.2em] font-medium">
            Contact
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            Let's Build Something{' '}
            <span className="text-gradient">Amazing</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            Ready to take your digital presence to the next level? We'd love to hear from you.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Form */}
          <AnimatedSection>
            <motion.form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl glass border border-white/5 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent-1 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent-1 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Service Needed</label>
                <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 focus:outline-none focus:border-accent-1 transition-colors">
                  <option value="">Select a service</option>
                  <option value="seo">SEO Optimization</option>
                  <option value="social">Social Media Marketing</option>
                  <option value="web">Web Development</option>
                  <option value="branding">Branding</option>
                  <option value="ads">Paid Advertising</option>
                  <option value="email">Email Marketing</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Budget Range</label>
                <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 focus:outline-none focus:border-accent-1 transition-colors">
                  <option value="">Select budget range</option>
                  <option value="5k-10k">$5,000 - $10,000</option>
                  <option value="10k-25k">$10,000 - $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k+">$50,000+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent-1 transition-colors resize-none"
                />
              </div>
              <motion.button
                type="submit"
                className="w-full py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-accent-1 to-accent-2 shadow-lg shadow-accent-1/25"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </motion.form>
          </AnimatedSection>

          {/* Info */}
          <AnimatedSection delay={0.1}>
            <div className="space-y-6">
              <div className="p-6 sm:p-8 rounded-2xl glass border border-white/5 space-y-6">
                <h3 className="text-lg font-semibold text-white">Get in Touch</h3>
                <div className="space-y-4">
                  {[
                    { icon: HiMail, label: 'Email', value: 'hello@agency.com' },
                    { icon: HiPhone, label: 'Phone', value: '+1 (555) 123-4567' },
                    { icon: HiLocationMarker, label: 'Location', value: 'San Francisco, CA' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-accent-1/10 flex items-center justify-center">
                        <item.icon className="text-accent-1" size={18} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">{item.label}</div>
                        <div className="text-sm text-gray-300">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="p-6 sm:p-8 rounded-2xl glass border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-4">Our Location</h3>
                <div className="h-48 rounded-xl bg-gradient-to-br from-accent-1/10 to-accent-2/10 border border-white/5 flex items-center justify-center">
                  <div className="text-center">
                    <HiLocationMarker className="mx-auto text-accent-1 mb-2" size={32} />
                    <p className="text-sm text-gray-400">San Francisco Bay Area</p>
                    <p className="text-xs text-gray-500">Available Worldwide</p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="p-6 sm:p-8 rounded-2xl glass border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {socials.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-accent-1/20 transition-all"
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <social.icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
