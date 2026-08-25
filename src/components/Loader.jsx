import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <div className="loader__inner">
        <motion.img src="/pcb-circular.png" alt="PCB" className="loader__logo" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} />
        <motion.div className="loader__bar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <motion.div className="loader__bar-fill" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ delay: 0.4, duration: 1.2, ease: 'easeInOut' }} />
        </motion.div>
      </div>
    </motion.div>
  )
}
