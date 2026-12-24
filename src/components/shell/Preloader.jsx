import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { TELUGU_NAME } from '../../lib/site'

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const controls = animate(0, 100, { duration: 1.6, ease: [0.76, 0, 0.24, 1], onUpdate: (v) => setCount(Math.round(v)), onComplete: onDone })
    return () => controls.stop()
  }, [onDone])

  return (
    <motion.div role="status" aria-label="Loading" className="fixed inset-0 z-[100] flex flex-col justify-between bg-plum p-6 text-white sm:p-10" exit={{ clipPath: 'inset(0% 0% 100% 0%)' }} initial={{ clipPath: 'inset(0% 0% 0% 0%)' }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}>
      <p className="font-telugu text-white/80">{TELUGU_NAME}</p>
      <p aria-hidden className="self-end font-serif text-[18vw] leading-none sm:text-[9vw]">{count}</p>
    </motion.div>
  )
}
