import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import photos from '../data/photos.json'
import { INTRO, INVITE, about, contact, goals } from '../lib/site'
import Fade from '../components/fx/Fade'
import Lines from '../components/fx/Lines'
import Veil from '../components/fx/Veil'
import Cta from '../components/ui/Cta'
import Intro from '../components/ui/Intro'

export default function Story() {
  const list = useRef(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.7', 'end 0.7'] })

  return (
    <>
      <Intro label="Our story" lines={['Rooted there,', 'growing here']} tab="Our Story" lede="Preserving and celebrating Telangana culture in Columbus, Ohio, since 2009." photo={photos.circle} />

      <section className="wrap space grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Veil src={photos.dance.src} alt="Community dancing in a ring around flower arrangements" className="aspect-[4/5]" />
        <Fade className="space-y-8 self-center">
          <p className="font-serif text-2xl leading-snug sm:text-3xl">{INTRO}</p>
          <p className="leading-8 text-soft">{contact.why}</p>
          <p className="leading-8">{INVITE}</p>
        </Fade>
      </section>

      <section id="vision" className="bg-sky">
        <div className="wrap space space-y-24">
          {[['Vision', about.vision], ['Mission', about.mission]].map(([title, text]) => (
            <div key={title} className="grid gap-6 lg:grid-cols-[1fr_2fr]">
              <h2 className="text-3xl italic sm:text-4xl">{title}</h2>
              <Fade><p className="font-serif text-[clamp(1.35rem,2.3vw,2rem)] leading-[1.2]">{text}</p></Fade>
            </div>
          ))}
        </div>
      </section>

      <section id="goals" className="wrap space grid gap-14 lg:grid-cols-[1fr_1.5fr]">
        <div className="self-start lg:sticky lg:top-32">
          <p className="label mb-5">Objectives</p>
          <Lines lines={['Ten goals']} className="display" />
          <div className="mt-10 flex flex-wrap gap-4">
            <Cta to="/people">Our people</Cta>
            <Cta to="/join" tone="solid">Get involved</Cta>
          </div>
        </div>
        {/* The thread fills as you read down the list. */}
        <div ref={list} className="relative pl-6 sm:pl-12">
          <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-ink/15" />
          <motion.span aria-hidden style={{ scaleY: scrollYProgress }} className="absolute inset-y-0 left-0 w-px origin-top bg-azure" />
          <ol>
            {goals.map((goal, i) => (
              <Fade as="li" key={goal} className="flex gap-6 border-b border-ink/15 py-10 sm:gap-10">
                <span aria-hidden className="w-10 shrink-0 font-serif text-3xl italic text-azure">{i + 1}</span>
                <p className="text-lg leading-8 sm:text-xl sm:leading-9">{goal}</p>
              </Fade>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
