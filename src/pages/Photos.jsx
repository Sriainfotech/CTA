import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import photos from '../data/photos.json'
import { categories, galleryItems } from '../lib/gallery'
import { smugmug } from '../lib/site'
import Cta from '../components/ui/Cta'
import Intro from '../components/ui/Intro'
import Lightbox from '../components/ui/Lightbox'

export default function Photos() {
  const [params, setParams] = useSearchParams()
  const [open, setOpen] = useState(null)
  const active = categories.includes(params.get('set')) ? params.get('set') : 'All'
  const items = active === 'All' ? galleryItems : galleryItems.filter((i) => i.category === active)

  return (
    <>
      <Intro label="Gallery" lines={['Photographs']} tab="Photos" lede="Moments from our festivals, sports and community gatherings." photo={photos.goddess} position="50% 35%" />
      <section className="wrap pb-24 pt-12">
        <h2 className="sr-only">Photo collection</h2>
        <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-x-8 gap-y-2 border-b border-ink/15">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={active === c} onClick={() => setParams(c === 'All' ? {} : { set: c }, { replace: true, preventScrollReset: true, state: { filter: true } })} className={`relative min-h-12 text-sm transition-colors ${active === c ? '' : 'text-soft hover:text-ink'}`}>
              {c}
              {active === c && <motion.span layoutId="set" className="absolute inset-x-0 -bottom-px h-px bg-azure" />}
            </button>
          ))}
        </div>
        {!items.length && <p className="py-20 text-center text-soft">No photos in this set yet.</p>}
        <ul key={active} className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.li key={item.src} className="aspect-square" initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge photo: ${item.alt}`} className="group relative block size-full overflow-hidden bg-lilac">
                <img src={item.src} alt="" width={item.w} height={item.h} loading="lazy" className={`size-full object-cover ${item.category === 'Event Posters' ? 'object-top' : ''} grayscale-[0.4] transition duration-1000 group-hover:scale-110 group-hover:grayscale-0`} />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-plum-deep text-white p-3 pt-10 text-left font-serif text-base italic sm:p-5 sm:pt-12 sm:text-2xl transition duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0">{item.category}</span>
              </button>
            </motion.li>
          ))}
        </ul>
        <div className="mt-16 text-center">
          <p className="mb-6 text-soft">Full photo albums from CTA events are hosted on SmugMug.</p>
          <Cta href={smugmug}>View full albums</Cta>
        </div>
      </section>
      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  )
}
