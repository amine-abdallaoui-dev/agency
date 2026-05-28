import { motion, AnimatePresence } from 'framer-motion'
import { HiCheckCircle } from 'react-icons/hi'

export default function Toast({ show, onClose }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -40, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed top-24 right-4 sm:right-8 z-[60] max-w-sm w-full"
        >
          <div className="relative p-4 rounded-2xl glass border border-accent-1/20 bg-dark-800/95 backdrop-blur-xl shadow-2xl shadow-accent-1/10">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <HiCheckCircle className="text-white" size={22} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">Message Sent!</p>
                <p className="text-sm text-gray-400 mt-0.5">
                  We've received your message and will get back to you within 24 hours.
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-colors text-xs"
              >
                ✕
              </button>
            </div>
            {/* Progress bar */}
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 4, ease: 'linear' }}
              onAnimationComplete={onClose}
              className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-gradient-to-r from-accent-1 to-accent-2"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
