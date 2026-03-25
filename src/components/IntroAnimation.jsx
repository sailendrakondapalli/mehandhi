import { motion, AnimatePresence } from 'framer-motion'
import { photos } from '../photos'

export default function IntroAnimation({ onComplete }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
        style={{ background: '#3a0010' }}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Background local photo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${photos.intro}')` }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(58,0,16,0.40)' }} />


        {/* Left hand door */}
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2 flex items-center justify-end pr-4"
          style={{ background: 'linear-gradient(to right, rgba(58,0,16,0.9), rgba(90,0,21,0.85))', originX: 0 }}
          initial={{ x: 0 }}
          animate={{ x: '-100%' }}
          transition={{ duration: 1.2, delay: 1.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="text-right">
            <div className="text-8xl select-none" style={{ filter: 'drop-shadow(0 0 20px rgba(212,160,23,0.6))' }}>🤚</div>
          </div>
        </motion.div>

        {/* Right hand door */}
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2 flex items-center justify-start pl-4"
          style={{ background: 'linear-gradient(to left, rgba(58,0,16,0.9), rgba(90,0,21,0.85))', originX: 1 }}
          initial={{ x: 0 }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.2, delay: 1.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="text-left">
            <div className="text-8xl select-none" style={{ filter: 'drop-shadow(0 0 20px rgba(212,160,23,0.6))', transform: 'scaleX(-1)' }}>🤚</div>
          </div>
        </motion.div>

        {/* Center content */}
        <motion.div
          className="relative z-10 text-center px-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div
            className="text-6xl mb-4"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 1, delay: 0.5, repeat: 1 }}
          >
            🌿
          </motion.div>
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-3"
            style={{ color: '#d4a017', fontFamily: 'Georgia, serif', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
          >
            Hemanth Mehandi Artist
          </motion.h1>
          <motion.p
            className="text-lg text-yellow-200 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Bringing Tradition to Your Hands
          </motion.p>
          <motion.div
            className="flex justify-center gap-2 text-3xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {['✨', '🌸', '✨'].map((e, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 1, delay: 1 + i * 0.2, repeat: Infinity, repeatDelay: 1 }}
              >
                {e}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Skip button */}
        <motion.button
          className="absolute bottom-8 right-8 text-yellow-200 text-sm underline opacity-70 hover:opacity-100 cursor-pointer bg-transparent border-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={onComplete}
        >
          Skip Intro →
        </motion.button>

        {/* Auto complete trigger */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 3.2 }}
          onAnimationComplete={onComplete}
        />
      </motion.div>
    </AnimatePresence>
  )
}
