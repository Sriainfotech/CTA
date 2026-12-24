import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useVelocity, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

/** Large typographic list; a photo trails the mouse over the row it is on. */
export default function HoverIndex({ rows }) {
  const [active, setActive] = useState(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 160, damping: 20 })
  const sy = useSpring(y, { stiffness: 160, damping: 20 })
  const tilt = useTransform(useVelocity(sx), [-1500, 1500], [-12, 12], { clamp: true })

  const track = (e) => {
    x.set(e.clientX)
    y.set(e.clientY)
  }

  return (
    <>
      <ul onPointerMove={track} onPointerLeave={() => setActive(null)} className="border-t border-ink/15">
        {rows.map((row, i) => {
          const Tag = row.to ? Link : 'button'
          return (
            <li key={row.title} className="border-b border-ink/15">
              <Tag
                {...(row.to ? { to: row.to } : { type: 'button', onClick: row.onClick })}
                onPointerEnter={(e) => e.pointerType === 'mouse' && (track(e), sx.jump(e.clientX), sy.jump(e.clientY), setActive(i))}
                className={`group grid w-full items-center gap-4 py-5 text-left transition-opacity duration-500 sm:py-7 lg:grid-cols-[1.5fr_1fr_auto] ${active !== null && active !== i ? 'lg:opacity-25' : ''}`}
              >
                <img src={row.image} alt="" loading="lazy" className={`aspect-[16/10] w-full object-cover [@media(pointer:fine)]:lg:hidden ${row.top ? 'object-top' : ''}`} />
                <span className="block min-w-0 font-serif text-[clamp(2rem,4vw,3.5rem)] leading-none transition-transform duration-700 group-hover:translate-x-4 group-hover:italic">{row.title}</span>
                <span className="block max-w-sm text-sm leading-6 text-soft">{row.note}</span>
                <ArrowUpRight aria-hidden strokeWidth={1} className="hidden size-8 transition duration-500 group-hover:rotate-45 group-hover:text-azure lg:block" />
              </Tag>
            </li>
          )
        })}
      </ul>

      <motion.div aria-hidden style={{ x: sx, y: sy, rotate: tilt }} className="pointer-events-none fixed left-0 top-0 z-30 hidden [@media(pointer:fine)]:lg:block">
        <AnimatePresence>
          {active !== null && (
            <motion.div key={active} initial={{ opacity: 0, scale: 0.6, clipPath: 'inset(45% 45% 45% 45%)' }} animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="absolute -left-40 -top-52 h-[26rem] w-80 overflow-hidden">
              <img src={rows[active].image} alt="" className={`size-full object-cover ${rows[active].top ? 'object-top' : ''}`} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
