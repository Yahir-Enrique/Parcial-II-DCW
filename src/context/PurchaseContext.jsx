import { createContext, useContext, useState, useCallback } from 'react'

// ─── Context ─────────────────────────────────────────────────────────────────
const PurchaseContext = createContext(null)

// ─── Provider ────────────────────────────────────────────────────────────────
export function PurchaseProvider({ children }) {
  const [purchasedIds, setPurchasedIds] = useState(() => {
    try {
      const stored = localStorage.getItem('pokecards_purchased')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  /**
   * handleSuccess(id)
   * Agrega el ID del Pokémon al estado global y persiste en localStorage.
   * Se llama desde onApprove de PayPal al completarse la transacción.
   */
  const handleSuccess = useCallback((id) => {
    setPurchasedIds((prev) => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      localStorage.setItem('pokecards_purchased', JSON.stringify(next))
      return next
    })
  }, [])

  return (
    <PurchaseContext.Provider value={{ purchasedIds, handleSuccess }}>
      {children}
    </PurchaseContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function usePurchase() {
  const ctx = useContext(PurchaseContext)
  if (!ctx) throw new Error('usePurchase must be used inside PurchaseProvider')
  return ctx
}
