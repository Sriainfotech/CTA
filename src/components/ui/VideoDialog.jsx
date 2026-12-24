import Dialog from './Dialog'

export default function VideoDialog({ onClose }) {
  return (
    <Dialog label="Telanganam 2018 video" onClose={onClose}>
      <div className="flex flex-1 items-center justify-center">
        <iframe title="Telanganam 2018 video" src="https://www.youtube-nocookie.com/embed/ipYT1b0gIW4?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" className="aspect-video w-full max-w-6xl" />
      </div>
    </Dialog>
  )
}
