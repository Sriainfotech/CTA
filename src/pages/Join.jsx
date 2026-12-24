import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import photos from '../data/photos.json'
import { benefits, contact, membership, phoneNumber } from '../lib/site'
import { openEmail, useForm } from '../lib/useForm'
import Fade from '../components/fx/Fade'
import Lines from '../components/fx/Lines'
import Cta from '../components/ui/Cta'
import Field from '../components/ui/Field'
import Intro from '../components/ui/Intro'
import SentNotice from '../components/ui/SentNotice'

const fields = {
  type: { label: 'Member type', required: true },
  firstName: { label: 'First name', required: true },
  middleName: { label: 'Middle name' },
  lastName: { label: 'Last name', required: true },
  email: { label: 'Email', required: true, type: 'email' },
  mobile: { label: 'Mobile', required: true, type: 'tel' },
  spouseName: { label: 'Spouse name' },
  spouseMobile: { label: 'Spouse mobile', type: 'tel' },
  address1: { label: 'Address 1', required: true },
  address2: { label: 'Address 2' },
  city: { label: 'City', required: true },
  state: { label: 'State', required: true },
  zip: { label: 'ZIP', required: true, type: 'zip' },
}
const layout = {
  firstName: ['sm:col-span-2', { autoComplete: 'given-name' }],
  middleName: ['sm:col-span-2', { autoComplete: 'additional-name' }],
  lastName: ['sm:col-span-2', { autoComplete: 'family-name' }],
  email: ['sm:col-span-3', { type: 'email', autoComplete: 'email' }],
  mobile: ['sm:col-span-3', { type: 'tel', autoComplete: 'tel' }],
  spouseName: ['sm:col-span-3', {}],
  spouseMobile: ['sm:col-span-3', { type: 'tel' }],
  address1: ['sm:col-span-6', { autoComplete: 'address-line1' }],
  address2: ['sm:col-span-6', { autoComplete: 'address-line2' }],
  city: ['sm:col-span-3', { autoComplete: 'address-level2' }],
  state: ['sm:col-span-2', { autoComplete: 'address-level1' }],
  zip: ['sm:col-span-1', { inputMode: 'numeric', autoComplete: 'postal-code' }],
}
const payments = [['PayPal', 'paypal'], ['Cash App', 'cashapp'], ['QuickPay', 'quickpay']]

function Benefits() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-ink/15">
      {benefits.groups.map((g, i) => {
        const active = open === i
        return (
          <li key={g.title} className="border-b border-ink/15">
            <h3>
              <button type="button" aria-expanded={active} aria-controls={`benefit-${i}`} onClick={() => setOpen(active ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-7 text-left text-2xl transition-all hover:italic sm:text-3xl">
                {g.title}
                <motion.span aria-hidden animate={{ rotate: active ? 45 : 0 }} className="shrink-0 font-sans text-4xl font-extralight">+</motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {active && (
                <motion.div id={`benefit-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5 }} className="overflow-hidden">
                  <div className="pb-8">
                    {g.note && <p className="mb-4 text-sm italic">{g.note}</p>}
                    <ul className="grid gap-x-12 gap-y-3 md:grid-cols-2">
                      {g.items.map((item) => <li key={item} className="font-normal leading-7">{item}</li>)}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

function ApplyForm() {
  const initial = { ...Object.fromEntries(Object.keys(fields).map((k) => [k, ''])), payment: 'PayPal', subscribe: true }
  const form = useForm(fields, initial, (values) => {
    const lines = Object.entries(fields).map(([k, f]) => `${f.label}: ${values[k].trim() || '-'}`)
    lines.push(`Preferred payment: ${values.payment}`, `Subscribe to updates: ${values.subscribe ? 'Yes' : 'No'}`)
    openEmail('CTA membership application', lines.join('\n'))
  })

  return (
    <form onSubmit={form.submit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-6">
      <fieldset className="sm:col-span-6">
        <legend className="label mb-3">Member type <span aria-hidden className="text-azure">*</span></legend>
        <div className="border-t border-ink/15">
          {membership.map((m, i) => {
            const value = `${m.name} - ${m.price}`
            return (
              <label key={m.name} className="block cursor-pointer">
                <input id={i === 0 ? 'f-type' : undefined} type="radio" name="type" value={value} checked={form.values.type === value} onChange={form.change} className="peer sr-only" />
                <span className="flex items-center justify-between gap-4 border-b border-ink/15 px-1 py-4 transition-all duration-500 hover:px-4 peer-checked:bg-ink peer-checked:px-4 peer-checked:text-page peer-focus-visible:outline peer-focus-visible:outline-azure">
                  <span>{m.name}</span>
                  <span className="font-serif text-3xl">{m.price}</span>
                </span>
              </label>
            )
          })}
        </div>
        {form.errors.type && <p role="alert" className="mt-2 text-sm text-azure">Choose a member type.</p>}
      </fieldset>

      {Object.entries(layout).map(([name, [span, extra]]) => (
        <Field key={name} form={form} name={name} label={fields[name].label} required={fields[name].required} className={span} {...extra} />
      ))}

      <fieldset className="sm:col-span-6">
        <legend className="label">Preferred payment mode</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {payments.map(([label, img]) => (
            <label key={label} className="cursor-pointer">
              <input type="radio" name="payment" value={label} checked={form.values.payment === label} onChange={form.change} className="peer sr-only" />
              <span className="flex h-14 min-w-28 items-center justify-center bg-white px-4 opacity-45 transition peer-checked:opacity-100 peer-focus-visible:outline peer-focus-visible:outline-azure">
                <img src={`/images/brand/${img}.png`} alt={label} className="h-7 w-auto object-contain" />
              </span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-xs text-soft">PayPal charges will be added (2.9% + $0.30 transaction fee).</p>
      </fieldset>

      <label className="flex items-center gap-3 text-sm sm:col-span-6">
        <input type="checkbox" name="subscribe" checked={form.values.subscribe} onChange={form.change} className="size-5 accent-azure" />
        Subscribe for latest updates and events.
      </label>

      <div className="sm:col-span-6">
        <p className="mb-6 text-sm text-soft">Submitting opens your email app with the application filled in. No payment is taken on this website.</p>
        <Cta type="submit" tone="solid">Prepare application email</Cta>
        <SentNotice show={form.sent}>Your application is drafted. Press send in your email app to submit it.</SentNotice>
      </div>
    </form>
  )
}

export default function Join() {
  return (
    <>
      <Intro label="Membership and involvement" lines={['Join the', 'community']} tab="Join" lede="Become a member, volunteer or support the association." photo={photos.circle} position="75% 60%" />

      <section id="benefits" className="bg-sky">
        <div className="wrap space">
          <div className="mb-16 grid gap-10 lg:grid-cols-2">
            <Lines lines={['Why become', 'a member?']} className="display" />
            <Fade className="space-y-5 leading-8">{benefits.intro.map((p) => <p key={p}>{p}</p>)}</Fade>
          </div>
          <Benefits />
        </div>
      </section>

      <section id="apply" className="wrap space grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div className="self-start lg:sticky lg:top-32">
          <p className="label mb-5">Apply</p>
          <Lines lines={['Membership', 'form']} className="text-[clamp(1.9rem,3.6vw,3rem)] leading-none" />
          <p className="mt-8 max-w-sm leading-7 text-soft">Want to volunteer or sponsor instead? Write to us and we will take it from there.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Cta to="/hello">Volunteer</Cta>
            <Cta to="/friends">Sponsors</Cta>
          </div>
        </div>
        <ApplyForm />
      </section>

      <section id="support" className="border-t border-ink/15">
        <Fade className="wrap space max-w-4xl text-center">
          <p className="label mb-6">Donate</p>
          <p className="font-serif text-xl leading-snug sm:text-3xl">{contact.why}</p>
          <p className="mx-auto mt-8 max-w-2xl leading-8 text-soft">{benefits.outro}</p>
          <p className="mt-4 text-sm text-soft">To donate, email us or call the Front Desk on {phoneNumber}.</p>
          <div className="mt-10"><Cta href={`mailto:${contact.email}?subject=${encodeURIComponent('Donation to CTA')}`} tone="solid">Email about donating</Cta></div>
        </Fade>
      </section>
    </>
  )
}
