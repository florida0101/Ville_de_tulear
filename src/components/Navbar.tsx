import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Navbar() {
  const location = useLocation()
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: 'rgba(0,20,60,0.82)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-xl"
            style={{ background: 'linear-gradient(135deg,#0055ff,#00c6a7)' }}
          >
            🌊
          </div>
          <span className="text-white font-bold text-lg tracking-wide group-hover:text-cyan-300 transition-colors">
            Ville de Tuléar
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {location.pathname !== '/' && (
            <Link
              to="/"
              className="px-4 py-1.5 rounded-full text-sm text-white/80 hover:text-white hover:bg-white/10 transition-all"
            >
              ← Accueil
            </Link>
          )}
          <a
            href="#stats"
            className="px-4 py-1.5 rounded-full text-sm text-white/80 hover:text-white hover:bg-white/10 transition-all hidden md:inline"
          >
            Statistiques
          </a>
          <a
            href="#infrastructures"
            className="px-4 py-1.5 rounded-full text-sm text-white/80 hover:text-white hover:bg-white/10 transition-all hidden md:inline"
          >
            Infrastructures
          </a>
          <span
            className="ml-2 px-4 py-1.5 rounded-full text-sm font-medium text-white"
            style={{ background: 'linear-gradient(90deg,#0055ff,#00c6a7)' }}
          >
            Madagascar 🇲🇬
          </span>
        </div>
      </div>
    </motion.nav>
  )
}
