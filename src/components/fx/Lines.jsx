import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

/** Each line rises out of a mask. */
export default function Lines({ lines, as = 'h2', className = '', delay = 0, onLoad }) {
  const Tag = motion[as]
  const trigger = onLoad === undefined ? { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } } : { animate: onLoad ? 'show' : 'hidden' }
  return (
    <Tag className={className} initial="hidden" {...trigger} variants={{ show: { transition: { staggerChildren: 0.11, delayChildren: delay } } }}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span className="block" variants={{ hidden: { y: '115%', rotate: 3 }, show: { y: 0, rotate: 0, transition: { duration: 1.1, ease } } }}>
            {line}{' '}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
