import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useState } from 'react'
import { infrastructures } from '../../data/infrastructures'
import { getIcon } from '../../lib/iconMap'

const pageVariants: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

export default function InfrastructureDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const infra = infrastructures.find((i) => i.id === id)
  const [copied, setCopied] = useState(false)

  if (!infra) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        <p className="text-2xl font-bold mb-4" style={{ color: '#001334' }}>
          Infrastructure introuvable
        </p>
        <Link to="/" className="text-blue-600 hover:underline">
          ← Retour à l'accueil
        </Link>
      </div>
    )
  }

  const pageUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareText = encodeURIComponent(`Découvrez ${infra.name} à Tuléar, Madagascar 🇲🇬`)

  const handleCopy = () => {
    navigator.clipboard.writeText(pageUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen"
      style={{ background: '#f0f4ff' }}
    >
      {/* ── HERO ─────────────────────────────────── */}
      <section
        className="relative flex flex-col justify-end overflow-hidden"
        style={{ minHeight: '60vh' }}
      >
        <div
          className={`absolute inset-0 bg-linear-to-br ${infra.gradient}`}
          style={{ opacity: 0.85 }}
        />
        <img
          src={infra.heroImage}
          alt={infra.name}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).style.display = 'none'
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
            zIndex: 1,
          }}
        />

        {/* Back button */}
        <div className="absolute top-20 left-6 z-20">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium"
            style={{
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.3)',
            }}
          >
            ← Retour à l'accueil
          </motion.button>
        </div>

        {/* Hero content */}
        <div className="relative z-10 px-6 pb-12 pt-32 max-w-6xl mx-auto w-full">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mb-4"
            style={{ background: `${infra.color}cc` }}
          >
            {infra.category}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-white font-black mb-3 flex items-center gap-4"
            style={{ fontSize: 'clamp(2rem,5vw,4rem)', lineHeight: 1.1 }}
          >
            <span style={{ fontSize: '1.2em' }}>{getIcon(infra.emoji)}</span>
            <span>{infra.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/80 text-lg max-w-2xl"
          >
            {infra.shortDesc}
          </motion.p>
        </div>
      </section>

      {/* ── MAIN CONTENT ─────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Description + Features + Gallery + Map */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              <h2 className="text-2xl font-bold mb-4" style={{ color: '#001334' }}>
                À propos
              </h2>
              <p className="leading-relaxed text-lg" style={{ color: '#374151' }}>
                {infra.description}
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-8"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              <h2 className="text-2xl font-bold mb-5" style={{ color: '#001334' }}>
                Caractéristiques principales
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {infra.features.map((f, i) => (
                  <motion.div
                    key={f}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + i * 0.06 }}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: `${infra.color}10` }}
                  >
                    <span
                      className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: infra.color }}
                    >
                      ✓
                    </span>
                    <span className="text-sm font-medium" style={{ color: '#374151' }}>
                      {f}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Google Maps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl overflow-hidden"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              <div className="p-6 pb-4">
                <h2 className="text-2xl font-bold" style={{ color: '#001334' }}>
                  📍 Localisation
                </h2>
                <p className="text-sm mt-1" style={{ color: '#6b7280' }}>
                  Tuléar (Toliara), Atsimo-Andrefana, Madagascar
                </p>
              </div>
              <iframe
                title={`Carte ${infra.name}`}
                src={infra.mapEmbed}
                width="100%"
                height="380"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          {/* Right: Stats + Social Share + Other infras */}
          <div className="space-y-6">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              <h3 className="text-lg font-bold mb-4" style={{ color: '#001334' }}>
                Statistiques clés
              </h3>
              <div className="space-y-4">
                {infra.stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.07 }}
                    className="flex justify-between items-center pb-3"
                    style={{ borderBottom: '1px solid #f3f4f6' }}
                  >
                    <span className="text-sm" style={{ color: '#6b7280' }}>
                      {s.label}
                    </span>
                    <span className="font-bold text-sm" style={{ color: infra.color }}>
                      {s.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Social Share */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              <h3 className="text-lg font-bold mb-4" style={{ color: '#001334' }}>
                Partager
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                  style={{ background: '#1877f2' }}
                >
                  <span>Facebook</span>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(pageUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                  style={{ background: '#000' }}
                >
                  <span>𝕏 Twitter</span>
                </a>
                <a
                  href={`https://wa.me/?text=${shareText}%20${encodeURIComponent(pageUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                  style={{ background: '#25d366' }}
                >
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                  style={{
                    background: copied ? '#10b981' : '#f3f4f6',
                    color: copied ? 'white' : '#374151',
                  }}
                >
                  <span>{copied ? '✓ Copié !' : '🔗 Copier lien'}</span>
                </button>
              </div>
            </motion.div>

            {/* Other Infrastructures */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl p-6"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              <h3 className="text-lg font-bold mb-4" style={{ color: '#001334' }}>
                Autres infrastructures
              </h3>
              <div className="space-y-2">
                {infrastructures
                  .filter((i) => i.id !== infra.id)
                  .slice(0, 5)
                  .map((other) => (
                    <Link
                      key={other.id}
                      to={`/infrastructure/${other.id}`}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                    >
                      <span className="text-xl" style={{ color: other.color }}>{getIcon(other.emoji)}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate" style={{ color: '#001334' }}>
                          {other.name}
                        </p>
                        <p className="text-xs truncate" style={{ color: '#9ca3af' }}>
                          {other.category}
                        </p>
                      </div>
                      <span className="text-gray-400 group-hover:text-gray-600 transition-colors">→</span>
                    </Link>
                  ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
