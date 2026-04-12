import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import { infrastructures, cityStats } from '../../data/infrastructures'
import { getIcon } from '../../lib/iconMap'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6 },
  }),
}

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: '#f0f4ff' }}>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-white overflow-hidden"
        style={{
          background: 'linear-gradient(160deg,#001d6e 0%,#0055ff 40%,#00b4ac 80%,#00e5c0 100%)',
        }}
      >
        {/* hero image overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: 'url(/tulear_hero.png)' }}
        />
        {/* animated wave */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path
              d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
              fill="#f0f4ff"
            />
          </svg>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 text-sm font-medium"
            style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)' }}
          >
            <span>✨</span>
            <span className="tracking-widest uppercase">Découvrez Tuléar</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-black mb-4"
            style={{ fontSize: 'clamp(3rem,8vw,7rem)', lineHeight: 1.05, letterSpacing: '-2px' }}
          >
            Ville de <span style={{ color: '#7df9e8' }}>Tuléar</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-2xl md:text-3xl font-light mb-4 opacity-90"
          >
            Toliara · Porte du Sud-Ouest Malgache
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-lg opacity-75 max-w-2xl mx-auto mb-10"
          >
            Troisième ville de Madagascar, baignée par le Canal de Mozambique, Tuléar est une
            cité vibrante aux lagons turquoise et aux cultures riches.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a
              href="#infrastructures"
              className="px-8 py-3 rounded-full font-semibold text-white transition-all hover:scale-105 active:scale-95"
              style={{ background: 'linear-gradient(135deg,#0055ff,#00c6a7)', boxShadow: '0 8px 30px rgba(0,85,255,0.4)' }}
            >
              Explorer les infrastructures
            </a>
            <a
              href="#stats"
              className="px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
              style={{
                background: 'rgba(255,255,255,0.18)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              Statistiques de la ville
            </a>
          </motion.div>
        </div>

        {/* floating badges */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-40 right-12 hidden lg:flex flex-col items-center gap-1 text-center"
          style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', borderRadius: 16, padding: '12px 20px' }}
        >
          <span className="text-3xl">🌊</span>
          <span className="text-xs font-medium opacity-80">Canal de<br/>Mozambique</span>
        </motion.div>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-48 left-10 hidden lg:flex flex-col items-center gap-1 text-center"
          style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', borderRadius: 16, padding: '12px 20px' }}
        >
          <span className="text-3xl">🇲🇬</span>
          <span className="text-xs font-medium opacity-80">Madagascar</span>
        </motion.div>
      </section>

      {/* ── CITY STATS ───────────────────────────────────────── */}
      <section id="stats" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: '#0055ff' }}>
              En chiffres
            </span>
            <h2 className="text-4xl md:text-5xl font-black mt-2" style={{ color: '#001334' }}>
              Tuléar en bref
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {cityStats.map((s, i) => (
              <motion.div
                key={s.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                whileHover={{ scale: 1.04 }}
                className="rounded-2xl p-6 text-center"
                style={{
                  background: 'white',
                  boxShadow: '0 4px 24px rgba(0,85,255,0.08)',
                  border: '1px solid rgba(0,85,255,0.07)',
                }}
              >
                <div className="text-3xl mb-3" style={{ color: '#0055ff' }}>{getIcon(s.icon)}</div>
                <div className="text-3xl font-black" style={{ color: '#0055ff' }}>
                  {s.value}
                </div>
                <div className="font-semibold mt-1" style={{ color: '#001334' }}>{s.label}</div>
                <div className="text-sm mt-1" style={{ color: '#6b7280' }}>{s.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURES GRID ─────────────────────────────── */}
      <section id="infrastructures" className="py-20 px-6" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: '#0055ff' }}>
              Explorer
            </span>
            <h2 className="text-4xl md:text-5xl font-black mt-2" style={{ color: '#001334' }}>
              Infrastructures Principales
            </h2>
            <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: '#6b7280' }}>
              Cliquez sur chaque infrastructure pour découvrir ses détails, galerie, localisation et informations complètes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {infrastructures.map((infra, i) => (
              <motion.div
                key={infra.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
              >
                <Link to={`/infrastructure/${infra.id}`} className="block group">
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="rounded-2xl overflow-hidden cursor-pointer"
                    style={{
                      boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
                      border: '1px solid rgba(0,0,0,0.06)',
                    }}
                  >
                    {/* Card Image */}
                    <div className="relative h-48 overflow-hidden">
                      <div
                        className={`absolute inset-0 bg-linear-to-br ${infra.gradient} opacity-80`}
                      />
                      <img
                        src={infra.image}
                        alt={infra.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => {
                          ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                        }}
                      />
                      {/* category badge */}
                      <div
                        className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white"
                        style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)' }}
                      >
                        {infra.category}
                      </div>
                      {/* emoji */}
                      <div className="absolute bottom-3 right-3 text-3xl drop-shadow-lg" style={{ color: 'white' }}>
                        {getIcon(infra.emoji)}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 bg-white">
                      <h3 className="text-lg font-bold mb-1" style={{ color: '#001334' }}>
                        {infra.name}
                      </h3>
                      <p className="text-sm mb-4" style={{ color: '#6b7280', lineHeight: 1.5 }}>
                        {infra.shortDesc}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2 flex-wrap">
                          {infra.stats.slice(0, 2).map((s) => (
                            <span
                              key={s.label}
                              className="text-xs px-2 py-1 rounded-full font-medium"
                              style={{
                                background: `${infra.color}18`,
                                color: infra.color,
                              }}
                            >
                              {s.value}
                            </span>
                          ))}
                        </div>
                        <span
                          className="text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all"
                          style={{ color: infra.color }}
                        >
                          Voir <span>→</span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAP OVERVIEW ─────────────────────────────────────── */}
      <section className="py-20 px-6" style={{ background: '#f0f4ff' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="text-center mb-10"
          >
            <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: '#0055ff' }}>
              Localisation
            </span>
            <h2 className="text-4xl font-black mt-2" style={{ color: '#001334' }}>
              Tuléar sur la carte
            </h2>
            <p className="mt-3 text-lg" style={{ color: '#6b7280' }}>
              Toliara, capitale régionale d'Atsimo-Andrefana, Madagascar
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden"
            style={{ boxShadow: '0 8px 48px rgba(0,85,255,0.15)', border: '4px solid white' }}
          >
            <iframe
              title="Carte de Tuléar"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120770.04!2d43.5923!3d-23.3565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1fb601b7d80b29a5%3A0xb9d38b8ee84b52f!2sToliara%2C%20Madagascar!5e0!3m2!1sfr!2smg!4v1617000000000!5m2!1sfr!2smg"
              width="100%"
              height="450"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer
        className="py-10 text-center text-white"
        style={{ background: 'linear-gradient(135deg,#001d6e,#0055ff)' }}
      >
        <div className="text-3xl mb-3">🌊</div>
        <p className="font-bold text-xl mb-1">Ville de Tuléar</p>
        <p className="text-white/60 text-sm">Toliara · Atsimo-Andrefana · Madagascar 🇲🇬</p>
      </footer>
    </div>
  )
}