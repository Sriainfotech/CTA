import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { lockScroll } from '../../lib/scroll'

/** Full-screen modal: locks scrolling, traps focus, closes with Escape. */
export default function Dialog({ label, onClose, onKey, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const opener = document.activeElement
    const unlock = lockScroll()
    ref.current.querySelector('button')?.focus()
    return () => {
      unlock()
      opener?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const handle = (event) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'Tab') {
        const nodes = [...ref.current.querySelectorAll('button, iframe')]
        const at = nodes.indexOf(document.activeElement)
        event.preventDefault()
        nodes[(at + (event.shiftKey ? -1 : 1) + nodes.length) % nodes.length].focus()
      } else onKey?.(event)
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  })

  return createPortal(
    <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent className="fixed inset-0 z-[80] flex flex-col bg-plum-deep/95 p-4 text-white backdrop-blur-xl sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <button type="button" onClick={onClose} aria-label="Close" className="ml-auto flex size-12 shrink-0 items-center justify-center rounded-full border border-white/30 transition hover:rotate-90 hover:bg-white hover:text-plum"><X aria-hidden strokeWidth={1.25} /></button>
      {children}
    </motion.div>,
    document.body,
  )
}
