import { Link } from 'react-router-dom'
import { apps, contact, mapHref, navLinks, phoneNumber, smugmug, social, telHref, SITE_NAME, TELUGU_NAME } from '../../lib/site'
import { openEmail, useForm } from '../../lib/useForm'
import { scrollTo } from '../../lib/scroll'
import Lines from '../fx/Lines'
import Magnetic from '../fx/Magnetic'
import SentNotice from '../ui/SentNotice'

function Subscribe() {
  const form = useForm({ subscribe: { label: 'Email', required: true, type: 'email' } }, { subscribe: '' }, ({ subscribe }) =>
    openEmail('Subscribe to CTA updates', `Please add ${subscribe.trim()} to the CTA updates and events list.`),
  )
  return (
    <form onSubmit={form.submit} noValidate>
      <label htmlFor="f-subscribe" className="label !text-white/70">Updates and event news</label>
      <div className="flex items-end gap-4">
        <input type="email" autoComplete="email" placeholder="Your email" {...form.bind('subscribe')} className="field min-w-0 flex-1" />
        <button type="submit" className="min-h-12 border-b border-white/25 text-sm transition hover:border-marigold hover:text-marigold">Subscribe</button>
      </div>
      {form.errors.subscribe && <p id="f-subscribe-error" role="alert" className="mt-2 text-sm text-marigold">{form.errors.subscribe}</p>}
      <SentNotice show={form.sent}>Send the drafted email to finish subscribing.</SentNotice>
    </form>
  )
}

export default function Footer() {
  return (
    <footer className="relative bg-plum-deep text-white">
      <div className="wrap space text-center">
        <p className="label !text-white/70 mb-8">Become a member, enjoy the benefits, support CTA</p>
        <Magnetic strength={0.12}>
          <Link to="/join" className="group block">
            <Lines lines={['Come celebrate', 'with us']} className="text-[clamp(2.25rem,6vw,5rem)] leading-[1] !text-white transition-colors duration-500 group-hover:italic group-hover:text-marigold" />
          </Link>
        </Magnetic>
      </div>

      <div className="wrap grid gap-12 border-t border-white/15 py-14 text-sm md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-md">
          <Subscribe />
          <p className="mt-8 leading-6 text-white/70">{contact.why}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-3">
            {navLinks.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-marigold">{l.label}</Link></li>)}
            <li><a href={smugmug} target="_blank" rel="noreferrer" className="hover:text-marigold">Photo albums</a></li>
          </ul>
        </nav>
        <div className="space-y-3 text-white/70">
          <a href={mapHref} target="_blank" rel="noreferrer" className="block hover:text-white">{contact.address}</a>
          <a href={telHref} className="block hover:text-white">Front Desk: {phoneNumber}</a>
          <a href={`mailto:${contact.email}`} className="block break-all hover:text-white">{contact.email}</a>
          <p className="flex gap-6 pt-2 text-white">
            {[['Facebook', social.facebook], ['X', social.twitter], ['YouTube', social.youtube]].map(([n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer" className="hover:text-marigold">{n}</a>)}
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            {apps.map((a) => <a key={a.href} href={a.href} target="_blank" rel="noreferrer"><img src={a.img} alt={a.label} loading="lazy" className="h-10 w-auto opacity-80 transition hover:opacity-100" /></a>)}
          </div>
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-xs text-white/70">
        <p>© {new Date().getFullYear()} {SITE_NAME} · <span className="font-telugu">{TELUGU_NAME}</span></p>
        <button type="button" onClick={() => scrollTo(0)} className="min-h-11 hover:text-white">Back to top ↑</button>
      </div>
    </footer>
  )
}
