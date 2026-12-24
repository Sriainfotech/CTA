import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import photos from '../data/photos.json'
import { clean, dateParts, pastEvents, upcomingEvents } from '../lib/events'
import { social } from '../lib/site'
import Lines from '../components/fx/Lines'
import Magnetic from '../components/fx/Magnetic'
import Veil from '../components/fx/Veil'
import Cta from '../components/ui/Cta'
import Intro from '../components/ui/Intro'
import VideoDialog from '../components/ui/VideoDialog'

function EventRow({ event, flip }) {
  const { day, month, year } = dateParts(event.isoDate)
  return (
    <article className="grid gap-8 border-t border-ink/15 py-16 lg:grid-cols-2 lg:gap-24">
      <Link to={`/celebrations/${event.slug}`} tabIndex={-1} aria-hidden className={`block ${flip ? 'lg:order-2' : ''}`}>
        <Veil src={event.img} alt="" className="aspect-[4/5]" imgClass="object-top" />
      </Link>
      <div className="flex flex-col justify-center">
        <p className="label">{event.category} · {month} {day}, {year}</p>
        <h3 className="mt-5 text-2xl leading-tight sm:text-4xl">
          <Link to={`/celebrations/${event.slug}`} className="transition-colors hover:italic hover:text-azure">{event.title}</Link>
        </h3>
        <p className="mt-6 line-clamp-4 max-w-lg leading-8 text-soft">{clean(event.summary)}</p>
        <p className="mt-6 text-sm">{event.time} — {event.location}</p>
        <div className="mt-10"><Cta to={`/celebrations/${event.slug}`}>Event details</Cta></div>
      </div>
    </article>
  )
}

export default function Celebrations() {
  const lists = { Upcoming: upcomingEvents(), Past: pastEvents() }
  const [tab, setTab] = useState(lists.Upcoming.length ? 'Upcoming' : 'Past')
  const [video, setVideo] = useState(false)

  return (
    <>
      <Intro label="Festivals, sports and community" lines={['Celebrations']} lede="Bathukamma, Telanganam and community sports through the year." photo={photos.bathukamma} position="50% 45%" />
      <section className="wrap space">
        <div role="group" aria-label="Filter events" className="mb-14 flex gap-10">
          {Object.entries(lists).map(([name, list]) => (
            <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)} className={`relative pb-3 font-serif text-2xl transition-colors sm:text-3xl ${tab === name ? '' : 'text-soft hover:text-ink'}`}>
              {name}<sup className="ml-1 font-sans text-sm">{list.length}</sup>
              {tab === name && <motion.span layoutId="when" className="absolute inset-x-0 bottom-0 h-px bg-azure" />}
            </button>
          ))}
        </div>
        <motion.div key={tab} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h2 className="sr-only">{tab} events</h2>
          {lists[tab].map((e, i) => <EventRow key={e.slug} event={e} flip={i % 2 === 1} />)}
          {!lists[tab].length && (
            <div className="border-y border-ink/15 py-24 text-center">
              <p className="font-serif text-2xl italic">No {tab.toLowerCase()} events listed yet</p>
              <p className="my-6 text-soft">Follow CTA to hear about the next gathering.</p>
              <Cta href={social.facebook}>Follow on Facebook</Cta>
            </div>
          )}
        </motion.div>
      </section>

      <section className="relative flex min-h-[70svh] items-center justify-center overflow-hidden bg-plum-deep text-center text-white">
        <img src={photos.circle.src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-40" />
        <div className="relative px-5">
          <p className="label mb-5 !text-white">Our signature event</p>
          <Lines lines={['Telanganam']} className="text-[clamp(2.5rem,7vw,6rem)] leading-none !text-white" />
          <Magnetic className="mt-10">
            <button type="button" onClick={() => setVideo(true)} aria-label="Play Telanganam 2018 video" className="flex size-28 items-center justify-center rounded-full border border-white/60 backdrop-blur transition hover:bg-white hover:text-plum">
              <Play aria-hidden strokeWidth={1} className="ml-1 size-9" />
            </button>
          </Magnetic>
        </div>
      </section>
      <AnimatePresence>{video && <VideoDialog onClose={() => setVideo(false)} />}</AnimatePresence>
    </>
  )
}
