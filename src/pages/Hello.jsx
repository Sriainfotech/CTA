import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import photos from '../data/photos.json'
import { contact, mapHref, phoneNumber, social, telHref } from '../lib/site'
import { openEmail, useForm } from '../lib/useForm'
import Fade from '../components/fx/Fade'
import Cta from '../components/ui/Cta'
import Field from '../components/ui/Field'
import Intro from '../components/ui/Intro'
import SentNotice from '../components/ui/SentNotice'

const fields = {
  name: { label: 'Name', required: true },
  email: { label: 'Email', required: true, type: 'email' },
  comment: { label: 'Message', required: true },
}
const ways = [
  { icon: Phone, label: 'Front Desk', value: phoneNumber, href: telHref, action: 'Call us' },
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}`, action: 'Write an email' },
  { icon: MapPin, label: 'Mailing address', value: contact.address, href: mapHref, action: 'Open in Maps' },
]
const topics = ['General', 'Membership', 'Events', 'Sponsorship', 'Volunteering']
const links = [
  ['Become a member', '/join#apply'],
  ['Sponsor CTA', '/friends'],
  ['See our celebrations', '/celebrations'],
]
const networks = [['Facebook', social.facebook], ['X', social.twitter], ['YouTube', social.youtube]]

export default function Hello() {
  const form = useForm(fields, { topic: topics[0], name: '', email: '', comment: '' }, ({ topic, name, email, comment }) =>
    openEmail(`${topic}: website message from ${name.trim()}`, `${comment.trim()}\n\n${name.trim()}\n${email.trim()}`),
  )

  return (
    <>
      <Intro label="Contact" lines={['Say namaste']} tab="Contact" lede="Questions about membership, events or sponsorship? Write to us." photo={photos.bathukamma} position="50% 65%" />

      <section className="bg-sky">
        <div className="wrap py-12 sm:py-16">
          <h2 className="sr-only">Ways to reach us</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {ways.map(({ icon: Icon, label, value, href, action }, i) => (
              <Fade as="li" key={label} delay={i * 0.08}>
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="group flex h-full flex-col rounded-2xl bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-7">
                  <span className="flex size-12 items-center justify-center rounded-full bg-lilac text-plum transition-colors group-hover:bg-plum group-hover:text-white">
                    <Icon aria-hidden strokeWidth={1.5} className="size-5" />
                  </span>
                  <span className="label mt-6">{label}</span>
                  <span className="mt-2 break-words font-serif text-2xl leading-tight text-plum">{value}</span>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-azure">
                    {action}
                    <ArrowUpRight aria-hidden className="size-4 transition group-hover:rotate-45" />
                  </span>
                </a>
              </Fade>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap space">
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-soft lg:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col bg-plum p-7 text-white sm:p-10">
            <h2 className="text-3xl !text-white">Let’s talk</h2>
            <p className="mt-4 max-w-sm leading-7 text-white/80">Choose what your message is about and we will know where to start.</p>
            <ul className="mt-8 border-t border-white/20">
              {links.map(([label, to]) => (
                <li key={to} className="border-b border-white/20">
                  <Link to={to} className="group flex min-h-14 items-center justify-between gap-4 transition-colors hover:text-marigold">
                    {label}
                    <ArrowUpRight aria-hidden className="size-4 transition group-hover:rotate-45" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <p className="label !text-marigold">Follow CTA</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {networks.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" className="flex min-h-11 items-center rounded-full border border-white/30 px-5 text-sm transition hover:bg-white hover:text-plum">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form onSubmit={form.submit} noValidate className="grid content-start gap-7 p-7 sm:grid-cols-2 sm:p-10">
            <h2 className="text-3xl sm:col-span-2">Send a message</h2>
            <fieldset className="sm:col-span-2">
              <legend className="label">What is it about?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <label key={t} className="cursor-pointer">
                    <input type="radio" name="topic" value={t} checked={form.values.topic === t} onChange={form.change} className="peer sr-only" />
                    <span className="flex min-h-11 items-center rounded-full border border-ink/20 px-5 text-sm transition peer-checked:border-plum peer-checked:bg-plum peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-azure">{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <Field form={form} name="name" label="Name" required autoComplete="name" />
            <Field form={form} name="email" label="Email" required type="email" autoComplete="email" />
            <Field form={form} name="comment" label="Message" required as="textarea" rows={5} className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <Cta type="submit" tone="solid">Compose email</Cta>
              <p className="mt-4 text-sm text-soft">This opens your email app with the message ready to send.</p>
              <SentNotice show={form.sent}>Your message is drafted. Press send in your email app.</SentNotice>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
