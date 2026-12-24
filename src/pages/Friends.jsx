import sponsors from '../data/sponsors.json'
import photos from '../data/photos.json'
import Fade from '../components/fx/Fade'
import Cta from '../components/ui/Cta'
import Intro from '../components/ui/Intro'

export default function Friends() {
  return (
    <>
      <Intro label="Sponsors" lines={['With gratitude']} tab="Sponsors" lede="The businesses and families who make CTA events possible." photo={photos.cricket} position="50% 65%" />
      <div className="bg-sky">
        <div className="wrap space space-y-12">
          {sponsors.map(({ tier, items }) => (
            <section key={tier} className="grid gap-5 border-b border-ink/15 pb-12 lg:grid-cols-[1fr_4fr]">
              <h2 className="text-2xl italic">{tier}</h2>
              <ul className="flex flex-wrap gap-3">
                {items.map((item, i) => {
                  const label = `${tier} sponsor ${i + 1}`
                  const image = <img src={item.logo} alt={label} loading="lazy" className="max-h-full max-w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-110" />
                  const box = `group flex size-full items-center justify-center bg-white p-5 ${tier === 'Diamond' ? 'h-44' : 'h-28'}`
                  return (
                    <Fade as="li" key={item.logo} delay={(i % 4) * 0.05} className={tier === 'Diamond' ? 'w-full sm:w-64' : 'w-[calc(50%-0.375rem)] sm:w-48'}>
                      {item.url ? (
                        <a href={item.url} target="_blank" rel="noreferrer" aria-label={`${label}: visit ${new URL(item.url).hostname}`} className={`${box} transition-shadow hover:shadow-soft`}>{image}</a>
                      ) : (
                        <div className={box}>{image}</div>
                      )}
                    </Fade>
                  )
                })}
              </ul>
            </section>
          ))}
          <div className="text-center">
            <p className="mb-6 font-serif text-3xl italic">Interested in sponsoring CTA?</p>
            <Cta to="/hello">Get in touch</Cta>
          </div>
        </div>
      </div>
    </>
  )
}
