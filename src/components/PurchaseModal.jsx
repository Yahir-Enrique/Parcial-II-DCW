import { motion, AnimatePresence } from 'framer-motion'
import PayPalPurchaseButton from './PayPalPurchaseButton'

// ─── PurchaseModal ────────────────────────────────────────────────────────────
export default function PurchaseModal({ poke, onClose, onSuccess }) {
  if (!poke) return null

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.82)',
          backdropFilter: 'blur(6px)',
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
        }}
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--gold-dark)',
            borderRadius: 20,
            padding: '2rem',
            width: 'min(480px, 100%)',
            boxShadow: '0 30px 80px rgba(0,0,0,0.7), 0 0 60px rgba(255,215,0,0.07)',
            position: 'relative',
            maxHeight: '90vh',
            overflowY: 'auto',
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'var(--text-muted)',
              width: 32,
              height: 32,
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              lineHeight: 1,
            }}
          >
            ✕
          </button>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div
              style={{
                fontFamily: '"Cinzel Decorative", serif',
                fontSize: '0.85rem',
                color: 'var(--gold)',
                marginBottom: '0.75rem',
                letterSpacing: '2px',
              }}
            >
              ✦ Adquirir Carta Coleccionable ✦
            </div>


            <div style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              margin: '0.75rem 0',
            }}
            >
              <motion.img
                src={poke.image}
                alt={poke.name}
                onError={(e) => {
                  e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png`
                }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  display: 'block',
                  width: 120,
                  height: 120,
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 8px 24px rgba(255,215,0,0.3))',
                  imageRendering: 'pixelated',
                  margin: '0 auto',
                }}
              />
            </div>

            <div
              style={{
                fontFamily: '"Cinzel Decorative", serif',
                fontSize: '1.4rem',
                color: 'var(--text)',
                textTransform: 'capitalize',
                margin: '0.5rem 0',
              }}
            >
              {poke.name}
            </div>

            <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
              {poke.types.map((t) => (
                <span key={t} className={`type-${t}`}
                  style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', padding: '3px 10px', borderRadius: 20 }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Price box */}
          <div
            style={{
              background: 'rgba(255,215,0,0.06)',

              borderRadius: 12,
              padding: '1rem',
              textAlign: 'center',
              marginBottom: '1.25rem',
            }}
          >
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 10,
                letterSpacing: 2,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              Precio de Mercado
            </div>
            <div
              style={{
                fontFamily: '"Cinzel Decorative", serif',
                fontSize: '2.2rem',
                color: 'var(--gold)',
                lineHeight: 1,
              }}
            >
              ${poke.price.toFixed(2)}
            </div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 10,
                color: 'var(--text-muted)',
                marginTop: 4,
              }}
            >
              EXP Base: {poke.baseExp ?? 'N/A'} &nbsp;•&nbsp; #{String(poke.id).padStart(3, '0')}
            </div>
          </div>

          {/* PayPal Button — forceReRender vinculado al precio del Pokémon */}
          <div
            style={{
              background: 'rgba(0,58,140,0.08)',
              border: '1px solid rgba(0,58,140,0.25)',
              borderRadius: 12,
              padding: '1.25rem',
            }}
          >
            <PayPalPurchaseButton
              amount={poke.price}
              pokemonId={poke.id}
              forceReRender={`${poke.id}_${poke.price}`}
              onSuccess={(id) => {
                onSuccess(id, poke.name)
                onClose()
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
