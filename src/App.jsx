import { useState } from 'react'
import { Toaster, toast } from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'

import { PurchaseProvider, usePurchase } from './context/PurchaseContext'
import { usePokemonData } from './hooks/usePokemonData'

import Header from './components/Header'
import MarketGrid from './components/MarketGrid'
import MyCardsSection from './components/MyCardsSection'
import PurchaseModal from './components/PurchaseModal'

// ─── Inner App (accesses PurchaseContext) ─────────────────────────────────────
function InnerApp() {
  const [tab, setTab] = useState('market')
  const [selectedPoke, setSelectedPoke] = useState(null)

  const { pokemon, loading, error } = usePokemonData()
  const { purchasedIds, handleSuccess } = usePurchase()

  // Stats for hero section
  const totalValue = pokemon
    .filter((p) => purchasedIds.includes(p.id))
    .reduce((sum, p) => sum + p.price, 0)

  // Handlers
  const onBuyClick = (poke) => setSelectedPoke(poke)
  const onClose = () => setSelectedPoke(null)

  const onSuccess = (id, name) => {
    handleSuccess(id)
    toast.success(`¡${name} desbloqueado!`, {
      duration: 3500,
      icon: '✦',
      style: {
        background: 'var(--surface2)',
        color: 'var(--text)',
        border: '1px solid var(--green-ok)',
        fontFamily: 'Rajdhani, sans-serif',
        fontSize: '15px',
        fontWeight: 600,
        padding: '12px 16px',
        borderRadius: '12px',
      },
      iconTheme: { primary: 'var(--gold)', secondary: 'var(--dark)' },
    })
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <Header tab={tab} setTab={setTab} />

      <main className="p-4 md:p-8 w-full max-w-[1400px] mx-auto">
        <AnimatePresence mode="wait">
          {tab === 'market' && (
            <motion.div
              key="market"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {/* Hero */}
              <div style={{ textAlign: 'center', padding: '3rem 0 2rem' }}>
                <h1
                  style={{
                    fontFamily: '"Cinzel Decorative", serif',
                    fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
                    background: 'linear-gradient(135deg, var(--gold) 0%, #FFF8DC 40%, var(--gold) 80%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    lineHeight: 1.2,
                    marginBottom: '0.5rem',
                  }}
                >
                  PokéStock
                </h1>
                <p
                  style={{
                    fontFamily: '"Space Mono", monospace',
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '3px',
                  }}
                >
                  COLECCIÓN OFICIAL DE CARTAS COLECCIONABLES
                </p>
                <div
                  style={{
                    width: 120,
                    height: 2,
                    background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
                    margin: '1.5rem auto',
                  }}
                />
              </div>

              {/* Stats */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '1rem',
                  marginBottom: '2rem',
                }}
              >
                {[
                  { num: loading ? '...' : pokemon.length, label: 'Cartas Disponibles' },
                  { num: purchasedIds.length, label: 'Cartas Adquiridas' },
                  { num: `$${totalValue.toFixed(2)}`, label: 'Valor Colección' },
                ].map(({ num, label }) => (
                  <div
                    key={label}
                    style={{
                      background: 'var(--surface)',
                      borderRadius: 12,
                      padding: '1rem 1.25rem',
                      textAlign: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >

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
                ))}
              </div>

              <MarketGrid pokemon={pokemon} loading={loading} error={error} onBuyClick={onBuyClick} />
            </motion.div>
          )}

          {tab === 'mycards' && (
            <motion.div
              key="mycards"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <MyCardsSection pokemon={pokemon} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer
        style={{
          textAlign: 'center',
          padding: '2rem',
          borderTop: '1px solid rgba(255,215,0,0.08)',
          marginTop: '3rem',
          color: 'var(--text-muted)',
          fontSize: 11,
          fontFamily: '"Space Mono", monospace',
          lineHeight: 2.2,
        }}
      >
        <div
          style={{
            fontFamily: '"Cinzel Decorative", serif',
            fontSize: 13,
            color: 'var(--gold-dark)',
            marginBottom: '0.5rem',
          }}
        >
          PokéStock
        </div>
        © 2026 Yahir Enrique Romero Flores — Todos los derechos reservados
        <br />
        Proyecto académico — Universidad UNIVO
        <br />
        <span style={{ opacity: 0.5 }}>
          Datos: PokéAPI v2 · Pagos: PayPal Sandbox · Sin fines comerciales
        </span>
      </footer>

      {/* Purchase Modal */}
      <PurchaseModal poke={selectedPoke} onClose={onClose} onSuccess={onSuccess} />

      {/* Toast notifications */}
      <Toaster position="bottom-right" reverseOrder={false} />
    </div>
  )
}

// ─── App (wraps context providers) ───────────────────────────────────────────
export default function App() {
  return (
    <PurchaseProvider>
      <InnerApp />
    </PurchaseProvider>
  )
}
