import { useState, useEffect } from 'react'
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js'

// ─── PayPalPurchaseButton ─────────────────────────────────────────────────────
/**
 * Componente encapsulado para el botón de PayPal.
 *
 * Props:
 * - amount     {number}   Precio en USD del Pokémon
 * - pokemonId  {number}   ID del Pokémon a comprar
 * - onSuccess  {function} Callback al completar la transacción: (pokemonId) => void
 * - forceReRender {string} Valor único por carta (id + price). CRÍTICO: evita
 *                          que PayPal intente cobrar el precio de la primera
 *                          carta seleccionada para todas las demás.
 */
export default function PayPalPurchaseButton({ amount, pokemonId, onSuccess, forceReRender }) {
  const [{ isPending, isRejected }] = usePayPalScriptReducer()
  const [error, setError] = useState(null)

  // Reset error si cambia el Pokémon seleccionado
  useEffect(() => {
    setError(null)
  }, [forceReRender])

  if (isPending) {
    return (
      <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-muted)', fontSize: 13 }}>
        <LoadingSpinner /> Cargando PayPal...
      </div>
    )
  }

  if (isRejected) {
    return (
      <div style={{ textAlign: 'center', padding: '1rem', color: '#FF6666', fontSize: 13 }}>
        ⚠ No se pudo cargar PayPal. Verifica tu Client ID en el archivo .env
      </div>
    )
  }

  return (
    <div>
      <div
        style={{
          fontFamily: '"Space Mono", monospace',
          fontSize: 10,
          letterSpacing: 2,
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          textAlign: 'center',
          marginBottom: '0.75rem',
        }}
      >
        Pago seguro vía PayPal Sandbox
      </div>

      {error && (
        <div style={{ color: '#FF6666', fontSize: 12, textAlign: 'center', marginBottom: '0.5rem' }}>
          {error}
        </div>
      )}

      {/*
       * forceReRender es CRÍTICO.
       * Al cambiar de Pokémon/precio, PayPal destruye y recrea el botón
       * asegurando que createOrder use el precio correcto cada vez.
       */}
      <PayPalButtons
        key={forceReRender}
        forceReRender={[forceReRender]}
        style={{
          layout: 'vertical',
          color: 'blue',
          shape: 'rect',
          label: 'pay',
          height: 45,
        }}
        createOrder={(_data, actions) => {
          return actions.order.create({
            purchase_units: [
              {
                description: `PokéStock - Pokémon #${pokemonId}`,
                amount: {
                  value: amount.toFixed(2),
                  currency_code: 'USD',
                },
              },
            ],
          })
        }}
        onApprove={async (_data, actions) => {
          try {
            await actions.order.capture()
            onSuccess(pokemonId)
          } catch (err) {
            setError('Error al procesar el pago. Intenta de nuevo.')
            console.error('PayPal capture error:', err)
          }
        }}
        onError={(err) => {
          setError('Error de PayPal. Intenta de nuevo.')
          console.error('PayPal error:', err)
        }}
        onCancel={() => {
          setError(null)
        }}
      />

    </div>
  )
}

// ─── Loading spinner ──────────────────────────────────────────────────────────
function LoadingSpinner() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 6, animation: 'spin 1s linear infinite' }}
    >
      <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none" />
      <path d="M8 2a6 6 0 0 1 6 6" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" fill="none" />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </svg>
  )
}
