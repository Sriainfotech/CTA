import { Component, Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import Navbar from './components/shell/Navbar'
import Footer from './components/shell/Footer'
import Preloader from './components/shell/Preloader'
import ScrollManager from './components/shell/ScrollManager'
import { Ready } from './lib/ready'
import { startSmoothScroll } from './lib/scroll'
import { contact } from './lib/site'
import Home from './pages/Home'

const Story = lazy(() => import('./pages/Story'))
const Celebrations = lazy(() => import('./pages/Celebrations'))
const Celebration = lazy(() => import('./pages/Celebration'))
const Photos = lazy(() => import('./pages/Photos'))
const People = lazy(() => import('./pages/People'))
const Join = lazy(() => import('./pages/Join'))
const Friends = lazy(() => import('./pages/Friends'))
const Hello = lazy(() => import('./pages/Hello'))
const Lost = lazy(() => import('./pages/Lost'))

// Addresses used by earlier versions of the website, so saved links keep working.
const redirects = {
  '/about': '/story',
  '/vision-mission': '/story#vision',
  '/goals': '/story#goals',
  '/events': '/celebrations',
  '/gallery': '/photos',
  '/leadership': '/people',
  '/executive-committee': '/people',
  '/advisory-board': '/people/advisory-board',
  '/board-of-trustees': '/people/board-of-trustees',
  '/past-presidents': '/people/past-presidents',
  '/membership': '/join',
  '/member-benefits': '/join#benefits',
  '/become-a-member': '/join#apply',
  '/donate': '/join#support',
  '/sponsors': '/friends',
  '/contact': '/hello',
}

function OldEvent() {
  return <Navigate to={`/celebrations/${useParams().slug}`} replace />
}

class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="wrap py-40 text-center">
        <h1 className="text-5xl">Something went wrong</h1>
        <p className="mt-4">Please reload the page. If the problem continues, email {contact.email}.</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-8 rounded-full border border-ink/30 px-8 py-3">Reload</button>
      </div>
    )
  }
}

export default function App() {
  const { pathname } = useLocation()
  const pageKey = pathname.startsWith('/people') ? '/people' : pathname
  // The opening counter plays once per visit, and never with reduced motion.
  const [ready, setReady] = useState(() => Boolean(sessionStorage.getItem('cta-intro')) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const finish = useCallback(() => {
    sessionStorage.setItem('cta-intro', '1')
    setReady(true)
  }, [])

  useEffect(() => startSmoothScroll(), [])
  useEffect(() => {
    if (pageKey === '/') document.title = 'Columbus Telangana Association (కొలంబస్ తెలంగాణ అసోసియేషన్)'
  }, [pageKey])

  return (
    <Ready.Provider value={ready}>
      <div className="overflow-x-clip">
        <a href="#main" className="sr-only z-[120] bg-ink px-4 py-2 text-page focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        <AnimatePresence>{!ready && <Preloader onDone={finish} />}</AnimatePresence>
        <div aria-hidden className="grain" />
        <Navbar />
        <ScrollManager />
        <main id="main" tabIndex={-1} className="min-h-screen outline-none">
          <ErrorBoundary key={pageKey}>
            <Suspense fallback={<div role="status" className="flex min-h-screen items-center justify-center font-serif text-3xl italic">Loading…</div>}>
              <motion.div key={pageKey} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
                <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/story" element={<Story />} />
                <Route path="/celebrations" element={<Celebrations />} />
                <Route path="/celebrations/:slug" element={<Celebration />} />
                <Route path="/photos" element={<Photos />} />
                <Route path="/people/:group?" element={<People />} />
                <Route path="/join" element={<Join />} />
                <Route path="/friends" element={<Friends />} />
                <Route path="/hello" element={<Hello />} />
                <Route path="/events/:slug" element={<OldEvent />} />
                <Route path="/leadership/:group" element={<Navigate to="/people" replace />} />
                {Object.entries(redirects).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
                <Route path="*" element={<Lost />} />
              </Routes>
              </motion.div>
            </Suspense>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </Ready.Provider>
  )
}
