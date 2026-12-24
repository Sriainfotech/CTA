import { useContext, useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { SITE_NAME } from '../../lib/site'
import { Ready } from '../../lib/ready'
import Lines from '../fx/Lines'

/**
 * The same opening on every inner page: a photograph banner of one height, with
 * label, title and description stacked bottom-left on the page grid.
 */
export default function Intro({ lines, tab, lede, label, photo, position = 'center' }) {
  const ready = useContext(Ready)
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '18%'])
  const name = tab || lines.join(' ')

  useEffect(() => {
    document.title = `${name} | ${SITE_NAME}`
  }, [name])

  return (
    <header ref={ref} className="relative mt-[113px] flex min-h-[22rem] items-end overflow-hidden bg-plum-deep text-white sm:min-h-[26rem] lg:mt-[73px] lg:min-h-[30rem]">
      <motion.div aria-hidden style={{ y }} className="absolute inset-0">
        <motion.img src={photo.src} alt="" style={{ objectPosition: position }} initial={{ scale: 1.2 }} animate={{ scale: ready ? 1 : 1.2 }} transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }} className="size-full object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum-deep via-plum-deep/65 to-plum-deep/20" />
      <div className="wrap relative pb-10 pt-16 sm:pb-14">
        {label && <p className="label mb-4 !text-marigold">{label}</p>}
        <Lines as="h1" lines={lines} onLoad={ready} className="display max-w-4xl !text-white" />
        {lede && <motion.p initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.5, duration: 1 }} className="mt-4 max-w-xl text-base leading-7 text-white/90">{lede}</motion.p>}
      </div>
    </header>
  )
}
