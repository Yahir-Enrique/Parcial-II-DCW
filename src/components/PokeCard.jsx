import { motion } from 'framer-motion'
import { usePurchase } from '../context/PurchaseContext'

// ─── Type → accent color map ──────────────────────────────────────────────────
const TYPE_COLORS = {
  fire: '#FF4400', water: '#0064C8', grass: '#00A03C',
  electric: '#FFC800', psychic: '#FF0064', ice: '#64C8FF',
  dragon: '#6400C8', dark: '#645040', fairy: '#FF64C8',
  normal: '#A0A078', fighting: '#B43C00', poison: '#820096',
  ground: '#966414', flying: '#6464C8', bug: '#649600',
  rock: '#786450', ghost: '#500078', steel: '#A0A0BE',
}

// ─── Card animation variants ──────────────────────────────────────────────────
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.35, ease: 'easeOut' },
  }),
}

// ─── PokeCard ─────────────────────────────────────────────────────────────────
export default function PokeCard({ poke, index, onBuyClick }) {
  const { purchasedIds } = usePurchase()
  const owned = purchasedIds.includes(poke.id)
  const accentColor = TYPE_COLORS[poke.types[0]] || '#B8860B'

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={() => !owned && onBuyClick(poke)}
      style={{
        background: 'var(--surface)',
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        cursor: owned ? 'default' : 'pointer',
        boxShadow: owned
          ? '0 0 20px rgba(255,215,0,0.12)'
          : '0 4px 16px rgba(0,0,0,0.3)',
      }}
    >
      {/* ── Image area ─────────────────────────────────────────────────────── */}
      <div
        style={{
          height: 160,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Glow circle */}
        <div
          style={{
            position: 'absolute',
            width: 140,
            height: 140,
            borderRadius: '50%',
            background: accentColor,
            opacity: 0.1,
          }}
        />

        {/* ID badge */}
        <span
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            fontFamily: '"Space Mono", monospace',
            fontSize: 11,
            color: 'var(--text-muted)',
            background: 'rgba(0,0,0,0.6)',
            padding: '2px 8px',
            borderRadius: 20,
            zIndex: 3,
          }}
        >
          #{String(poke.id).padStart(3, '0')}
        </span>

        {/* Owned badge */}
        {owned && (
          <span
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              background: 'rgba(0,200,83,0.15)',
              border: '1px solid var(--green-ok)',
              borderRadius: 20,
              padding: '2px 7px',
              fontSize: 11,
              fontWeight: 700,
              color: 'var(--green-ok)',
              letterSpacing: '0.5px',
              zIndex: 10,
            }}
          >
            Adquirido
          </span>
        )}

        {/* Pokémon image */}
        <motion.img
          src={poke.image}
          alt={poke.name}
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png`
          }}
          whileHover={{ scale: 1.1, y: -4 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          style={{
            width: 120,
            height: 120,
            objectFit: 'contain',
            position: 'relative',
            zIndex: 2,
            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.6))',
            imageRendering: 'pixelated',
          }}
        />

        {/* Lock overlay — visible on hover when not owned */}
        {!owned && (
          <div
            className="lock-overlay-hover"
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 5,
              display: 'flex',
              alignItems: 'flex-end',
              background: 'rgba(10,10,15,0.55)',
              backdropFilter: 'blur(3px)',
              padding: '0.75rem',
              opacity: 0,
              transition: 'opacity 0.25s ease',
              borderRadius: '16px 16px 0 0',
            }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); onBuyClick(poke) }}
              style={{
                width: '100%',
                padding: '8px 12px',
                background: 'linear-gradient(135deg, var(--gold-dark), #D4AF37)',
                color: 'var(--dark)',
                border: 'none',
                borderRadius: 8,
                fontFamily: 'Rajdhani, sans-serif',
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: 2,
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Adquirir
            </button>
          </div>
        )}
      </div>

      {/* ── Card body ──────────────────────────────────────────────────────── */}
      <div
        style={{
          padding: '1rem',

        }}
      >
        {/* Name */}
        <div
          style={{
            fontFamily: '"Cinzel Decorative", serif',
            fontSize: '0.8rem',
            color: 'var(--gold-light)',
            textTransform: 'capitalize',
            marginBottom: '0.4rem',
            lineHeight: 1.3,
          }}
        >
          {poke.name}
        </div>

        {/* Types */}
        <div className="flex gap-1 flex-wrap mb-3">
          {poke.types.map((t) => (
            <span key={t} className={`type-badge type-${t}`}
              style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', padding: '2px 8px', borderRadius: 20 }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Stats grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 6,
            marginBottom: '0.75rem',
          }}
        >
          {[
            { label: 'HP', val: poke.hp },
            { label: 'ATK', val: poke.attack },
            { label: 'SPD', val: poke.speed },
            { label: 'EXP', val: poke.baseExp ?? '—' },
          ].map(({ label, val }) => (
            <div key={label} style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              {label}{' '}
              <span style={{ color: 'var(--text)', fontWeight: 600, fontFamily: '"Space Mono", monospace' }}>
                {val}
              </span>
            </div>
          ))}
        </div>

        {/* Price */}
        <div
          style={{
            fontFamily: '"Cinzel Decorative", serif',
            fontSize: '1.15rem',
            color: 'var(--gold)',
            marginBottom: '0.75rem',
            display: 'flex',
            alignItems: 'baseline',
            gap: 4,
          }}
        >
          ${poke.price.toFixed(2)}
          <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'Rajdhani, sans-serif', letterSpacing: 1 }}>
            USD
          </span>
        </div>

        {/* CTA */}
        {owned ? (
          <div
            style={{
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--green-ok)',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '1px',
            }}
          >
            EN TU COLECCIÓN
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => { e.stopPropagation(); onBuyClick(poke) }}
            style={{
              width: '100%',
              padding: '9px 14px',
              background: ' #fff9e7ff',
              color: 'var(--dark)',
              border: 'none',
              borderRadius: 8,
              fontFamily: 'Rajdhani, sans-serif',
              fontWeight: 700,
              fontSize: 12,
              letterSpacing: 2,
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Comprar
          </motion.button>
        )}
      </div>

      {/* Hover overlay CSS trick */}
      <style>{`
        .lock-overlay-hover { opacity: 0 !important; }
        [data-hovered="true"] .lock-overlay-hover { opacity: 1 !important; }
      `}</style>
    </motion.div>
  )
}

