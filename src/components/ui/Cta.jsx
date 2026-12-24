import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Magnetic from '../fx/Magnetic'

const tones = {
  solid: 'bg-azure text-page border-azure',
  line: 'border-current/30',
}

export default function Cta({ to, href, tone = 'line', children, className = '', ...props }) {
  const Tag = to ? Link : href ? 'a' : 'button'
  return (
    <Magnetic>
      <Tag
        to={to}
        href={href}
        {...(href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
        {...(Tag === 'button' ? { type: 'button' } : {})}
        {...props}
        className={`group relative inline-flex min-h-14 items-center gap-4 overflow-hidden rounded-full border px-8 text-sm font-medium ${tones[tone]} ${className}`}
      >
        <span aria-hidden className="absolute inset-0 translate-y-full rounded-[50%] bg-ink transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:rounded-none" />
        <span className="relative transition-colors group-hover:text-page">{children}</span>
        <ArrowUpRight aria-hidden className="relative size-4 transition duration-500 group-hover:rotate-45 group-hover:text-page" />
      </Tag>
    </Magnetic>
  )
}
