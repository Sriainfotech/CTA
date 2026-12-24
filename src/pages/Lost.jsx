import Cta from '../components/ui/Cta'
import photos from '../data/photos.json'
import Intro from '../components/ui/Intro'

export default function Lost() {
  return (
    <>
      <Intro lines={['Page not found']} lede="The page you were looking for does not exist or has moved." photo={photos.goddess} />
      <div className="wrap py-12"><Cta to="/">Back to Home</Cta></div>
    </>
  )
}
