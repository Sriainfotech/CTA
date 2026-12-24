import photos from '../data/photos.json'
import events from '../data/events.json'

const item = (photo, category, alt, extra) => ({ ...photo, category, alt, ...extra })

export const galleryItems = [
  item(photos.bathukamma, 'Bathukamma', 'Tall Bathukamma flower arrangement surrounded by families in festive dress'),
  item(photos.goddess, 'Bathukamma', 'Decorated idol set among layers of marigolds and flowers'),
  item(photos.cricket, 'Sports', 'Cricket team celebrating with a trophy under floodlights'),
  item(photos.circle, 'Bathukamma', 'Women in sarees forming a circle around Bathukamma arrangements in a park'),
  item(photos.group, 'Community', 'Large group of women in traditional dress posing outdoors'),
  item(photos.dance, 'Community', 'Community dancing in a ring around flower arrangements'),
  ...events.map((e) => item({ src: e.img, w: e.w, h: e.h }, 'Event Posters', `Poster for ${e.title}`)),
]

export const categories = ['All', ...new Set(galleryItems.map((i) => i.category))]
