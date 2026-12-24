import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import photos from '../data/photos.json'
import { clean, findEvent, isPast } from '../lib/events'
import Fade from '../components/fx/Fade'
import Intro from '../components/ui/Intro'
import Cta from '../components/ui/Cta'
import Lightbox from '../components/ui/Lightbox'

export default function Celebration() {
  const event = findEvent(useParams().slug)
  const [zoom, setZoom] = useState(false)
  if (!event) return <Navigate to="/celebrations" replace />
  const past = isPast(event)
  const poster = { src: event.img, alt: `Poster for ${event.title}` }

  return (
    <>
    <Intro key={event.slug} label={event.category} lines={[event.title]} tab={event.title} photo={photos.circle} />
    <article className="wrap grid gap-14 pb-24 pt-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
      <div>
        <Link to="/celebrations" className="label hover:text-ink">← All celebrations</Link>
        {past && <p className="mt-8 border-l border-azure pl-4 text-sm">This event has taken place. Registration is closed.</p>}
        <dl className="mt-6 border-t border-ink/15">
          {[['Date', event.dateLong], ['Time', event.time], ['Venue', event.location]].map(([label, value]) => (
            <div key={label} className="grid gap-2 border-b border-ink/15 py-5 sm:grid-cols-[140px_1fr]">
              <dt className="label pt-1">{label}</dt>
              <dd className="text-lg">{value}</dd>
            </div>
          ))}
        </dl>
        <Fade className="mt-12 space-y-6 font-serif text-xl leading-relaxed sm:text-2xl">{event.paras.map((p) => <p key={p}>{clean(p)}</p>)}</Fade>
        {event.highlights && (
          <>
            <h2 className="mt-16 text-2xl italic">Highlights</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {event.highlights.map((h, i) => <Fade as="li" key={h} delay={i * 0.05} className="border-b border-ink/15 py-4">{h}</Fade>)}
            </ul>
          </>
        )}
        {event.after && <p className="mt-10 leading-8 text-soft">{event.after}</p>}
        <div className="mt-12 flex flex-wrap gap-4">
          {!past && (event.regUrl ? <Cta href={event.regUrl} tone="solid">Register now</Cta> : <Cta to="/hello" tone="solid">Ask about registration</Cta>)}
          <Cta href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`}>Open map</Cta>
        </div>
      </div>
      <Fade className="mx-auto w-full max-w-lg self-start lg:sticky lg:top-28">
        <button type="button" onClick={() => setZoom(true)} aria-label="Enlarge event poster" className="group block w-full overflow-hidden">
          <img src={poster.src} alt={poster.alt} width={event.w} height={event.h} className="h-auto w-full transition duration-700 group-hover:scale-105" />
        </button>
      </Fade>
      <AnimatePresence>{zoom && <Lightbox items={[poster]} index={0} onChange={() => {}} onClose={() => setZoom(false)} />}</AnimatePresence>
    </article>
    </>
  )
}
