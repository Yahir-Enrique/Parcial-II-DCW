import { motion } from 'framer-motion'
import PokeCard from './PokeCard'

// ─── Skeleton Card ────────────────────────────────────────────────────────────
function SkeletonCard({ index }) {
  const shimmer = {
    background: 'linear-gradient(90deg, var(--surface2) 25%, rgba(255,215,0,0.05) 50%, var(--surface2) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      style={{
        background: 'var(--surface)',
        borderRadius: 16,
        border: '1px solid rgba(255,215,0,0.08)',
        overflow: 'hidden',
        height: 340,
      }}
    >
      {/* Image area */}
      <div style={{ height: 160, ...shimmer }} />

      {/* Body */}
      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ height: 14, borderRadius: 6, width: '80%', ...shimmer }} />
        <div style={{ height: 14, borderRadius: 6, width: '55%', ...shimmer }} />
        <div style={{ height: 14, borderRadius: 6, width: '95%', ...shimmer }} />
        <div style={{ height: 14, borderRadius: 6, width: '70%', ...shimmer }} />
        <div style={{ height: 36, borderRadius: 8, width: '100%', marginTop: 4, ...shimmer }} />
      </div>

      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </motion.div>
  )
}

// ─── MarketGrid ───────────────────────────────────────────────────────────────
export default function MarketGrid({ pokemon, loading, error, onBuyClick }) {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '1.5rem',
  }

  // Loading skeletons
  if (loading) {
    return (
      <div style={gridStyle}>
        {Array.from({ length: 12 }).map((_, i) => (
          <SkeletonCard key={i} index={i} />
        ))}
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '3rem 2rem',
          color: '#FF6666',
          background: 'rgba(255,0,0,0.05)',
          borderRadius: 16,
          border: '1px solid rgba(255,0,0,0.2)',
          fontFamily: '"Space Mono", monospace',
          fontSize: 13,
          lineHeight: 2,
        }}
      >
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚠️</div>
        <strong>Error al conectar con PokéAPI</strong>
        <br />
        <span style={{ color: 'var(--text-muted)' }}>{error}</span>
        <br />
        <small style={{ color: 'var(--text-muted)' }}>Verifica tu conexión a internet e intenta de nuevo.</small>
      </div>
    )
  }

  // Cards
  return (
    <div style={gridStyle}>
      {pokemon.map((poke, i) => (
        <PokeCard key={poke.id} poke={poke} index={i} onBuyClick={onBuyClick} />
      ))}
    </div>
  )
}
