import { usePurchase } from '../context/PurchaseContext'

// ─── Header ───────────────────────────────────────────────────────────────────
export default function Header({ tab, setTab }) {
  const { purchasedIds } = usePurchase()

  return (
    <header
      style={{
        background: 'linear-gradient(180deg, #0D0D18 0%, rgba(13,13,24,0.97) 100%)',
        borderBottom: '2px solid var(--gold-dark)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
      }}
      className="px-4 md:px-6 py-3 md:py-0 flex flex-wrap items-center justify-center sm:justify-between min-h-[72px] gap-4"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <img src="/image.png" width={36} height={36} alt="logo" style={{ borderRadius: '50%' }} />
        <span
          style={{
            fontFamily: '"Cinzel Decorative", serif',
            fontSize: 'clamp(0.85rem, 2vw, 1.3rem)',
            background: 'linear-gradient(135deg, var(--gold) 0%, #FFF8DC 50%, var(--gold) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '1px',
          }}
        >
          PokéStock
        </span>
      </div>

      {/* Navigation */}
      <nav
        className="flex gap-1 rounded-xl p-1"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      >
        {[
          { id: 'market', label: 'Tienda' },
          { id: 'mycards', label: 'Mis Cartas' },
        ].map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className="rounded-lg px-4 py-2 text-sm font-semibold uppercase tracking-widest transition-all duration-200"
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              border: 'none',
              cursor: 'pointer',
              background: tab === id ? 'var(--gold-dark)' : 'transparent',
              color: tab === id ? 'var(--dark)' : 'var(--text-muted)',
            }}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Collection counter */}
      <div
        className="flex items-center gap-2 rounded-lg px-3 py-2 flex-shrink-0"
        style={{
          background: 'rgba(255,215,0,0.08)',
          fontSize: '13px',
          fontWeight: 600,
          color: 'var(--gold)',
          letterSpacing: '0.5px',
        }}
      >
        <span>{purchasedIds.length}</span>
        <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>/ 25 cartas</span>
      </div>
    </header>
  )
}
