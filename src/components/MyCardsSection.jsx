import { motion } from 'framer-motion'
import { usePurchase } from '../context/PurchaseContext'
import PokeCard from './PokeCard'

// ─── Stat card ────────────────────────────────────────────────────────────────
function StatCard({ num, label }) {
  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid rgba(255,215,0,0.15)',
        borderRadius: 12,
        padding: '1rem 1.25rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: 2,
          background: 'linear-gradient(90deg, transparent, var(--gold-dark), transparent)',
        }}
      />
      <span
        style={{
          display: 'block',
          fontFamily: '"Cinzel Decorative", serif',
          fontSize: '1.7rem',
          color: 'var(--gold)',
        }}
      >
        {num}
      </span>
      <span
        style={{
          display: 'block',
          fontSize: 10,
          letterSpacing: 2,
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          marginTop: 4,
        }}
      >
        {label}
      </span>
    </div>
  )
}

// ─── MyCardsSection ───────────────────────────────────────────────────────────
export default function MyCardsSection({ pokemon }) {
  const { purchasedIds } = usePurchase()
  const myCards = pokemon.filter((p) => purchasedIds.includes(p.id))
  const totalValue = myCards.reduce((sum, p) => sum + p.price, 0)
  const completion = Math.round((myCards.length / 25) * 100)

  return (
    <div style={{ paddingTop: '1rem' }}>
      {/* Section title */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          marginBottom: '1.5rem',
        }}
      >
        <h2
          style={{
            fontFamily: '"Cinzel Decorative", serif',
            fontSize: '1.2rem',
            color: 'var(--gold)',
            whiteSpace: 'nowrap',
          }}
        >
          Mi Colección
        </h2>
        <div
          style={{
            flex: 1,
            height: 1,
            background: 'linear-gradient(90deg, var(--gold-dark), transparent)',
          }}
        />
      </div>

      {myCards.length === 0 ? (
        /* Empty state */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            textAlign: 'center',
            padding: '5rem 2rem',
            color: 'var(--text-muted)',
          }}
        >
          <div style={{ fontSize: '3.5rem', marginBottom: '1rem', opacity: 0.35 }}>🃏</div>
          <div
            style={{
              fontFamily: '"Cinzel Decorative", serif',
              fontSize: '1rem',
              color: 'var(--text-muted)',
              marginBottom: '0.5rem',
            }}
          >
            Tu colección está vacía
          </div>
          <div style={{ fontSize: 13 }}>
            Ve al Mercado y adquiere tu primera carta Pokémon coleccionable
          </div>
        </motion.div>
      ) : (
        <>
          {/* Stats */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <StatCard num={myCards.length} label="Cartas Adquiridas" />
            <StatCard num={`$${totalValue.toFixed(2)}`} label="Valor Total USD" />
            <StatCard num={`${completion}%`} label="Colección Completa" />
          </div>

          {/* Grid of owned cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {myCards.map((poke, i) => (
              <PokeCard key={poke.id} poke={poke} index={i} onBuyClick={() => { }} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
