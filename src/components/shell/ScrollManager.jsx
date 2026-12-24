import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollTo } from '../../lib/scroll'

export default function ScrollManager() {
  const { pathname, hash, key, state } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    const samePage = previous.current === pathname
    const tabSwitch = pathname.startsWith('/people') && previous.current.startsWith('/people')
    previous.current = pathname

    if (!hash) {
      if (!state?.filter && !tabSwitch) scrollTo(0, !samePage)
      return
    }
    // The target may belong to a page that is still loading, so retry briefly.
    let tries = 0
    let timer
    const seek = () => {
      const target = document.getElementById(hash.slice(1))
      if (target) scrollTo(target, true)
      else if (tries++ < 20) timer = setTimeout(seek, 100)
    }
    timer = setTimeout(seek, 50)
    return () => clearTimeout(timer)
  }, [pathname, hash, key, state])

  return null
}
