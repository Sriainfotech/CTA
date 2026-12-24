import org from '../data/organization.json'

export const { about, goals, benefits, membership, contact, social, smugmug } = org
export const SITE_NAME = 'Columbus Telangana Association'
export const TELUGU_NAME = 'కొలంబస్ తెలంగాణ అసోసియేషన్'
export const INTRO =
  'CTA is a non-profit and an Ohio-based Organization, founded in 2009, with a small group of individuals and families. CTA has grown significantly in a short period and is now one of the biggest organizations in Ohio. Our signature event Telanganam is becoming more popular every year.'
export const INVITE = 'We request you to become a member, enjoy the benefits, and support CTA.'

export const phoneNumber = contact.phone.replace(/^Front Desk:\s*/, '')
export const telHref = `tel:+1${phoneNumber.replace(/\D/g, '')}`
export const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`

export const apps = [
  { label: 'Get it on Google Play', img: '/images/brand/google-play.webp', href: 'https://play.google.com/store/apps/developer?id=CTAOHIO' },
  { label: 'Download on the App Store', img: '/images/brand/app-store.webp', href: 'https://itunes.apple.com/us/app/cta-ohio/id1462551792' },
]

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/story', label: 'Our Story' },
  { to: '/celebrations', label: 'Celebrations' },
  { to: '/photos', label: 'Photos' },
  { to: '/people', label: 'People' },
  { to: '/join', label: 'Join' },
  { to: '/friends', label: 'Sponsors' },
  { to: '/hello', label: 'Contact' },
]
