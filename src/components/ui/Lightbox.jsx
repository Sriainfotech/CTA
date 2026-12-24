import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Dialog from './Dialog'

const control = 'flex size-12 shrink-0 items-center justify-center rounded-full border border-white/30 transition hover:bg-white hover:text-plum'

export default function Lightbox({ items, index, onChange, onClose }) {
  const item = items[index]
  const many = items.length > 1
  const step = (by) => onChange((index + by + items.length) % items.length)

  return (
    <Dialog label="Photo viewer" onClose={onClose} onKey={(e) => (e.key === 'ArrowRight' ? step(1) : e.key === 'ArrowLeft' && step(-1))}>
      <div className="flex min-h-0 flex-1 items-center justify-center py-5" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <motion.img key={item.src} src={item.src} alt={item.alt} initial={{ opacity: 0, scale: 1.06, filter: 'blur(14px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 0.6 }} drag={many ? 'x' : false} dragSnapToOrigin onDragEnd={(_, info) => Math.abs(info.offset.x) > 60 && step(info.offset.x < 0 ? 1 : -1)} className="max-h-full max-w-full touch-pan-y object-contain" />
      </div>
      <div className="flex items-center justify-between gap-4">
        {many ? <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}><ArrowLeft aria-hidden strokeWidth={1.25} /></button> : <span />}
        <p className="text-center text-sm text-white/80" aria-live="polite">{item.alt}{many && ` — ${index + 1}/${items.length}`}</p>
        {many ? <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}><ArrowRight aria-hidden strokeWidth={1.25} /></button> : <span />}
      </div>
    </Dialog>
  )
}
