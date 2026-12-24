import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/** Image that wipes open on arrival and drifts slower than the page. */
export default function Veil({ src, alt, className = '', imgClass = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div className="absolute inset-0" initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true }} transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}>
        <motion.img src={src} alt={alt} loading="lazy" style={{ y }} className={`absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover ${imgClass}`} />
      </motion.div>
    </div>
  )
}
