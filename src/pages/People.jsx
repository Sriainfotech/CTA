import { motion } from 'framer-motion'
import { NavLink, Navigate, useParams } from 'react-router-dom'
import leadership from '../data/leadership.json'
import photos from '../data/photos.json'
import Fade from '../components/fx/Fade'
import Intro from '../components/ui/Intro'

const groups = { '': 'Executive Committee', 'advisory-board': 'Advisory Board', 'board-of-trustees': 'Board of Trustees', 'past-presidents': 'Past Presidents' }
const initials = (name) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('')

const Card = ({ member: m, index }) => (
  <Fade as="li" delay={(index % 6) * 0.05} className="group w-[calc(50%-0.5rem)] sm:w-44">
    <div className="aspect-[3/4] overflow-hidden bg-lilac">
      {m.img ? (
        <img src={m.img} alt={m.name} loading="lazy" className="size-full object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
      ) : (
        <span aria-hidden className="flex size-full items-center justify-center font-serif text-4xl italic text-soft transition duration-700 group-hover:text-azure">{initials(m.name)}</span>
      )}
    </div>
    <h3 className="mt-3 text-lg leading-tight">{m.name}</h3>
    {(m.year || m.role) && <p className="label mt-1 !tracking-[0.14em]">{m.year || m.role}</p>}
  </Fade>
)

const People = ({ members }) =>
  members.length ? (
    <ul className="flex flex-wrap gap-x-4 gap-y-8">
      {members.map((m, i) => <Card key={m.name} member={m} index={i} />)}
    </ul>
  ) : (
    <p className="py-16 text-center text-soft">No members have been listed yet.</p>
  )

export default function PeoplePage() {
  const { group = '' } = useParams()
  if (!(group in groups)) return <Navigate to="/people" replace />
  const flat = { 'advisory-board': leadership.advisory, 'board-of-trustees': leadership.trustees, 'past-presidents': leadership.pastPresidents }

  return (
    <>
      <Intro label="Leadership" lines={['The people']} tab={groups[group]} lede="The volunteers who guide and run Columbus Telangana Association." photo={photos.cricket} position="50% 30%" />
      <section className="wrap pb-24 pt-10">
        <nav aria-label="Leadership groups" className="mb-12 border-b border-ink/15">
          <ul className="grid grid-cols-2 gap-x-8 md:flex">
            {Object.entries(groups).map(([slug, label]) => (
              <li key={slug}>
                <NavLink to={slug ? `/people/${slug}` : '/people'} end className={({ isActive }) => `relative flex min-h-12 items-center text-sm transition-colors ${isActive ? '' : 'text-soft hover:text-ink'}`}>
                  {({ isActive }) => (
                    <>
                      {label}
                      {isActive && <motion.span layoutId="group" className="absolute inset-x-0 -bottom-px h-px bg-azure" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {group === '' ? (
          <div className="flex flex-wrap gap-x-4 gap-y-10 sm:gap-x-12">
            {leadership.executive.map((team) => (
              <div key={team.title} className={`sm:w-auto sm:max-w-full ${team.members.length === 1 ? 'w-[calc(50%-0.5rem)] max-sm:[&_li]:w-full' : 'w-full'}`}>
                {/* w-0 min-w-full keeps a long team name from widening its block */}
                <h2 className="mb-5 w-0 min-w-full border-b border-ink/15 pb-3 text-xl italic">{team.title}</h2>
                <People members={team.members} />
              </div>
            ))}
          </div>
        ) : (
          <div key={group}>
            <h2 className="mb-6 text-2xl italic">{groups[group]}</h2>
            <People members={flat[group]} />
          </div>
        )}
      </section>
    </>
  )
}
