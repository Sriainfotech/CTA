import { useEffect, useRef, useState } from 'react'
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from 'framer-motion'

/** Photos standing in a slowly turning 3D circle. Drag to spin, click to open. */
export default function Ring({ items, onOpen }) {
  const host = useRef(null)
  const rotation = useMotionValue(0)
  const reduce = useReducedMotion()
  const visible = useInView(host)
  const busy = useRef(false)
  const travelled = useRef(0)
  const [width, setWidth] = useState(1200)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(host.current)
    return () => observer.disconnect()
  }, [])

  useAnimationFrame((_, delta) => {
    if (!reduce && visible && !busy.current) rotation.set(rotation.get() + delta * 0.006)
  })

  const step = 360 / items.length
  const card = Math.round(Math.min(340, Math.max(170, width * 0.24)))
  const radius = Math.round(card / 2 / Math.tan(Math.PI / items.length)) + card * 0.14

  const face = (i) => {
    const current = rotation.get()
    const target = current + ((((-i * step - current) % 360) + 540) % 360) - 180
    animate(rotation, target, { duration: 0.8, ease: [0.16, 1, 0.3, 1] })
  }

  return (
    <motion.div
      ref={host}
      className="relative w-full cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
      style={{ height: card * 1.75, perspective: 1800 }}
      onPanStart={() => {
        busy.current = true
        travelled.current = 0
      }}
      onPan={(_, info) => {
        travelled.current += Math.abs(info.delta.x)
        rotation.set(rotation.get() + info.delta.x * 0.22)
      }}
      onPanEnd={() => (busy.current = false)}
      onPointerDown={() => (travelled.current = 0)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && (busy.current = true)}
      onPointerLeave={() => (busy.current = false)}
    >
      <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: `translateZ(${-radius}px)` }}>
        <motion.ul className="absolute inset-0" style={{ rotateY: rotation, transformStyle: 'preserve-3d' }}>
          {items.map((item, i) => (
            <li key={item.src} className="absolute left-1/2 top-1/2" style={{ width: card, height: card * 1.3, marginLeft: -card / 2, marginTop: -card * 0.65, transform: `rotateY(${i * step}deg) translateZ(${radius}px)`, backfaceVisibility: 'hidden' }}>
              <button type="button" aria-label={`Enlarge photo: ${item.alt}`} onFocus={(e) => e.target.matches(':focus-visible') && ((busy.current = true), face(i))} onBlur={() => (busy.current = false)} onClick={(e) => (e.detail === 0 || travelled.current < 6) && onOpen(i)} className="group block size-full overflow-hidden bg-lilac">
                <img src={item.src} alt="" draggable="false" loading="lazy" className="size-full object-cover grayscale-[0.5] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
              </button>
            </li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  )
}
