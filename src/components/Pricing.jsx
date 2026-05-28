import { motion } from 'framer-motion'
import { HiCheck } from 'react-icons/hi'
import AnimatedSection from './AnimatedSection'

const plans = [
  {
    name: 'Starter',
    price: '$2,999',
    period: '/month',
    description: 'Perfect for startups and small teams looking to establish their digital presence.',
    gradient: 'from-accent-3 to-accent-4',
    popular: false,
    features: [
      'SEO Audit & Optimization',
      'Social Media Management (2 platforms)',
      'Monthly Performance Reports',
      'Basic Email Marketing',
      'Dedicated Account Manager',
      '12-hour Response Time',
    ],
  },
  {
    name: 'Growth',
    price: '$5,999',
    period: '/month',
    description: 'For growing businesses ready to scale their marketing efforts significantly.',
    gradient: 'from-accent-1 to-accent-2',
    popular: true,
    features: [
      'Everything in Starter, plus:',
      'Full SEO Strategy & Execution',
      'Social Media Management (4 platforms)',
      'Content Creation & Blog Writing',
      'Advanced Email Automation',
      'PPC Campaign Management',
      'Bi-weekly Strategy Calls',
      '6-hour Response Time',
      'Custom Dashboard Access',
    ],
  },
  {
    name: 'Enterprise',
    price: '$9,999',
    period: '/month',
    description: 'Comprehensive marketing solutions for established enterprises with ambitious goals.',
    gradient: 'from-amber-500 to-orange-500',
    popular: false,
    features: [
      'Everything in Growth, plus:',
      'Full-Funnel Marketing Strategy',
      'Unlimited Social Media Management',
      'Premium Content Production',
      'Advanced Analytics & Attribution',
      'Conversion Rate Optimization',
      'Dedicated Creative Team',
      'Weekly Strategy Sessions',
      '1-hour Response Time',
      'Priority Support',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-1/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs sm:text-sm text-accent-1 uppercase tracking-[0.2em] font-medium">
            Pricing
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            Simple, Transparent{' '}
            <span className="text-gradient">Pricing</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            Choose the plan that fits your needs. All plans include a 14-day free trial.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <AnimatedSection key={plan.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className={`relative h-full rounded-2xl p-8 flex flex-col ${
                  plan.popular
                    ? 'bg-gradient-to-b from-accent-1/10 to-dark-800 border-2 border-accent-1/50 shadow-xl shadow-accent-1/10'
                    : 'glass border border-white/5'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-accent-1 to-accent-2 text-white">
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">{plan.name}</h3>
                  <p className="text-sm text-gray-400 mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400 ml-1">{plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-gray-300">
                        <HiCheck className={`w-5 h-5 flex-shrink-0 bg-gradient-to-r ${plan.gradient} rounded-full p-0.5 text-white`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.a
                  href="#contact"
                  className={`block text-center py-3.5 rounded-xl font-medium transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-accent-1 to-accent-2 text-white shadow-lg shadow-accent-1/25'
                      : 'glass text-white hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Get Started
                </motion.a>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
