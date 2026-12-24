import { useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import leadership from '../data/leadership.json'
import photos from '../data/photos.json'
import sponsors from '../data/sponsors.json'
import { findEvent, pastEvents, upcomingEvents, dateParts } from '../lib/events'
import { galleryItems } from '../lib/gallery'
import { Ready } from '../lib/ready'
import { about, membership } from '../lib/site'
import Fade from '../components/fx/Fade'
import HoverIndex from '../components/fx/HoverIndex'
import Lines from '../components/fx/Lines'
import LiquidStage from '../components/fx/LiquidStage'
import Ring from '../components/fx/Ring'
import Veil from '../components/fx/Veil'
import Cta from '../components/ui/Cta'
import Lightbox from '../components/ui/Lightbox'
import VideoDialog from '../components/ui/VideoDialog'
import { Link } from 'react-router-dom'

const slides = [photos.bathukamma.src, photos.goddess.src, photos.circle.src, photos.cricket.src]
const captions = ['Bathukamma', 'Traditions', 'Together', 'Sports']

function Hero() {
  const ready = useContext(Ready)
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduce || !ready) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 5500)
    return () => clearTimeout(timer)
  }, [index, ready, reduce])

  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden text-white">
      <LiquidStage sources={slides} index={index} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-deep/95 via-plum-deep/25 to-plum-deep/10" />

      <div className="wrap relative pb-8 pt-32">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.6, duration: 1 }} className="label mb-4 !text-white">Columbus, Ohio · Since 2009</motion.p>
        <Lines as="h1" onLoad={ready} delay={0.2} className="text-[clamp(2.4rem,7vw,6rem)] leading-[0.95] !text-white tracking-[-0.03em]" lines={['Telangana,', <em key="e">far from home.</em>]} />

        <div className="mt-8 flex flex-col gap-6 border-t border-white/30 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-sm text-sm leading-6">Columbus Telangana Association preserves and celebrates Telangana culture.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {captions.map((c, i) => (
              <li key={c}>
                <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={`relative min-h-11 text-xs uppercase tracking-[0.2em] transition ${i === index ? '' : 'text-white/60 hover:text-white'}`}>
                  {c}
                  {i === index && <motion.span key={index} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduce ? 0 : 5.5, ease: 'linear' }} className="absolute inset-x-0 bottom-1 h-0.5 origin-left bg-marigold" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** A sentence with small photographs set into it, which widen as they arrive. */
function Statement() {
  const Chip = ({ photo }) => (
    <motion.span aria-hidden initial={{ width: 0 }} whileInView={{ width: '1.9em' }} viewport={{ once: true, margin: '0px 0px -20% 0px' }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }} className="mx-[0.12em] inline-block h-[0.78em] overflow-hidden rounded-full align-baseline">
      <img src={photo.src} alt="" loading="lazy" className="h-full w-[1.9em] max-w-none object-cover" />
    </motion.span>
  )
  return (
    <section className="wrap space">
      <Fade><p className="label mb-10">Who we are</p></Fade>
      <Fade>
        <h2 className="text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.12]">
          A few families <Chip photo={photos.group} /> began it in 2009. Today it is one of the biggest <Chip photo={photos.circle} /> organizations in Ohio, keeping <em className="text-azure">Telangana</em> <Chip photo={photos.goddess} /> close.
        </h2>
      </Fade>
      <div className="mt-16 grid gap-10 border-t border-ink/15 pt-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
        {[['Vision', about.vision], ['Mission', about.mission]].map(([title, text], i) => (
          <Fade key={title} delay={i * 0.1}>
            <h3 className="mb-3 text-3xl italic">{title}</h3>
            <p className="max-w-md text-sm leading-7 text-soft">{text}</p>
          </Fade>
        ))}
        <div className="self-end"><Cta to="/story">Our story</Cta></div>
      </div>
    </section>
  )
}

/** A framed photograph that opens up to fill the screen while scrolling. */
function Aperture() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const clipPath = useTransform(scrollYProgress, [0, 0.6], ['inset(22% 28% 22% 28% round 400px)', 'inset(0% 0% 0% 0% round 0px)'])
  const scale = useTransform(scrollYProgress, [0, 0.6], [1.35, 1])
  const opacity = useTransform(scrollYProgress, [0.55, 0.75], [0, 1])
  const y = useTransform(scrollYProgress, [0.55, 0.75], [60, 0])

  return (
    <section ref={ref} className={reduce ? '' : 'h-[260vh]'}>
      <div className={`${reduce ? 'relative h-svh' : 'sticky top-0 h-screen'} overflow-hidden`}>
        <motion.div className="absolute inset-0" style={reduce ? undefined : { clipPath }}>
          <motion.img src={photos.bathukamma.src} alt="Tall Bathukamma flower arrangement surrounded by families" loading="lazy" style={reduce ? undefined : { scale }} className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/90 via-transparent" />
        </motion.div>
        <motion.div style={reduce ? undefined : { opacity, y }} className="wrap absolute inset-x-0 bottom-0 pb-12 text-white">
          <h2 className="text-[clamp(2.25rem,6vw,5rem)] leading-[0.95] !text-white">Bathukamma</h2>
          <p className="mt-4 max-w-lg leading-7">The vibrant festival of flowers “Saddula Bathukamma”, with family, friends, joy, music and our beautiful Telangana traditions.</p>
        </motion.div>
      </div>
    </section>
  )
}

function Celebrations() {
  const [video, setVideo] = useState(false)
  const bathukamma = findEvent('bathukamma-sambaralu-2026')
  const pickleball = findEvent('pickleball-2026')
  const upcoming = upcomingEvents()
  const latest = upcoming[0] || pastEvents()[0]
  const date = dateParts(latest.isoDate)
  const rows = [
    { title: 'Bathukamma', note: 'CTA Bathukamma Sambaralu — Kolatam, Jammi Pooja, music and prizes.', image: photos.circle.src, to: `/celebrations/${bathukamma.slug}` },
    { title: 'Telanganam', note: 'Our signature event, more popular every year. Watch Telanganam 2018.', image: photos.dance.src, onClick: () => setVideo(true) },
    { title: 'Pickleball', note: 'The CTA 2026 Pickleball Tournament for our Columbus community.', image: pickleball.img, top: true, to: `/celebrations/${pickleball.slug}` },
    { title: 'Sports', note: 'Entertainment and sports programs from CTA.', image: photos.cricket.src, to: '/photos?set=Sports' },
  ]

  return (
    <section className="wrap space">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label mb-5">Celebrations</p>
          <Lines lines={['The year, as we', 'celebrate it']} className="display" />
        </div>
        <Link to={`/celebrations/${latest.slug}`} className="group max-w-xs border-l border-azure pl-5">
          <span className="label block">{upcoming[0] ? 'Next' : 'Most recent'} · {date.month} {date.day}, {date.year}</span>
          <span className="mt-2 block font-serif text-2xl leading-tight group-hover:italic">{latest.title}</span>
        </Link>
      </div>
      <HoverIndex rows={rows} />
      <div className="mt-12"><Cta to="/celebrations">All events</Cta></div>
      <AnimatePresence>{video && <VideoDialog onClose={() => setVideo(false)} />}</AnimatePresence>
    </section>
  )
}

function Orbit() {
  const [open, setOpen] = useState(null)
  return (
    <section className="space overflow-hidden bg-lilac">
      <div className="wrap text-center">
        <p className="label mb-5">Photographs — drag to turn</p>
        <Lines lines={['Moments in the round']} className="display" />
      </div>
      <div className="my-14"><Ring items={galleryItems} onOpen={setOpen} /></div>
      <div className="text-center"><Cta to="/photos">Open the gallery</Cta></div>
      <AnimatePresence>{open !== null && <Lightbox items={galleryItems} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}

function Membership() {
  const fee = membership.find((m) => m.name.startsWith('Regular')).price
  const perks = ['Discounted tickets to CTA Signature and other events', 'Members only workshops and education seminars', 'Dental, tuition, restaurant and grocery discounts', 'PVSA volunteer hours for eligible members']
  return (
    <section className="wrap space grid gap-14 lg:grid-cols-2 lg:gap-24">
      <Veil src={photos.group.src} alt="Women in traditional dress posing outdoors" className="aspect-[4/5]" />
      <div className="flex flex-col justify-center">
        <p className="label">Membership</p>
        <Lines lines={[fee, 'a year of belonging']} className="mt-4 text-[clamp(1.9rem,3.6vw,3rem)] leading-none [&>span:first-child]:text-[2em] [&>span:first-child]:italic [&>span:first-child]:text-azure" />
        <ul className="mt-12 border-t border-ink/15">
          {perks.map((p, i) => <Fade as="li" key={p} delay={i * 0.07} className="flex gap-6 border-b border-ink/15 py-5"><span aria-hidden className="font-serif italic text-azure">{i + 1}</span>{p}</Fade>)}
        </ul>
        <div className="mt-10 flex flex-wrap gap-4">
          <Cta to="/join#apply" tone="solid">Apply now</Cta>
          <Cta to="/join#benefits">All benefits</Cta>
        </div>
      </div>
    </section>
  )
}

function Presidents() {
  return (
    <section className="wrap grid gap-10 pb-16 sm:pb-24 lg:grid-cols-[1fr_2fr]">
      <div className="flex flex-col items-start gap-6">
        <Lines lines={['Our Presidents']} className="display" />
        <Cta to="/people">Meet everyone</Cta>
      </div>
      <ul className="grid w-full max-w-3xl gap-8 sm:grid-cols-2 lg:justify-self-end">
        {leadership.presidents.map((p) => (
          <li key={p.name}>
            <Veil src={p.img} alt={p.name} className="aspect-[3/4]" imgClass="object-top grayscale transition-[filter] duration-700 hover:grayscale-0" />
            <p className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 pb-4">
              <span className="font-serif text-2xl">{p.name}</span>
              <span className="label">President</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Supporters() {
  const featured = sponsors.filter((s) => ['Diamond', 'Platinum'].includes(s.tier)).flatMap((s) => s.items.map((item, i) => ({ ...item, label: `${s.tier} sponsor ${i + 1}` })))
  return (
    <section className="space bg-sky">
      <div className="wrap">
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Lines lines={['With gratitude to']} className="display" />
          <Cta to="/friends">All sponsors</Cta>
        </div>
        <ul className="grid grid-cols-2 border-l border-t border-ink/15 sm:grid-cols-4">
          {featured.map((s, i) => (
            <Fade as="li" key={s.logo} delay={(i % 4) * 0.06} className="flex h-36 items-center justify-center border-b border-r border-ink/15 p-7">
              <img src={s.logo} alt={s.label} loading="lazy" className="max-h-full max-w-full object-contain mix-blend-multiply grayscale transition duration-500 hover:scale-105 hover:grayscale-0" />
            </Fade>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Aperture />
      <Celebrations />
      <Orbit />
      <Membership />
      <Presidents />
      <Supporters />
    </>
  )
}
