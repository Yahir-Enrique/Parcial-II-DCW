import { useState, useEffect } from 'react'
import axios from 'axios'

const POKEAPI_BASE = 'https://pokeapi.co/api/v2'
const POKEMON_LIMIT = 25

// ─── Price Calculator ─────────────────────────────────────────────────────────
/**
 * calculatePrice(baseExperience)
 * Asigna un precio en USD según la experiencia base del Pokémon.
 * Pokémon más raros (mayor EXP) cuestan más.
 */
export function calculatePrice(baseExperience) {
  if (!baseExperience) return 4.99
  if (baseExperience >= 250) return 49.99
  if (baseExperience >= 180) return 29.99
  if (baseExperience >= 120) return 19.99
  if (baseExperience >= 70)  return 12.99
  return 6.99
}

// ─── Helper: extract stat value ──────────────────────────────────────────────
function getStat(stats, name) {
  return stats.find((s) => s.stat.name === name)?.base_stat ?? 0
}

// ─── Helper: get best image ───────────────────────────────────────────────────
function getImage(sprites, id) {
  return (
    sprites?.other?.['official-artwork']?.front_default ||
    sprites?.other?.home?.front_default ||
    sprites?.front_default ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
  )
}

// ─── usePokemonData ───────────────────────────────────────────────────────────
/**
 * Hook principal que carga los primeros POKEMON_LIMIT Pokémon
 * con todos sus datos enriquecidos y precios calculados.
 */
export function usePokemonData() {
  const [pokemon, setPokemon]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchAll() {
      setLoading(true)
      setError(null)

      try {
        // 1. Lista de los primeros 25 Pokémon
        const listRes = await axios.get(
          `${POKEAPI_BASE}/pokemon?limit=${POKEMON_LIMIT}&offset=0`
        )

        // 2. Detalle de cada uno en paralelo
        const detailRequests = listRes.data.results.map((p) =>
          axios.get(p.url).then((r) => r.data)
        )
        const details = await Promise.all(detailRequests)

        if (cancelled) return

        // 3. Transformar al modelo de la app
        const enriched = details.map((d) => ({
          id:       d.id,
          name:     d.name,
          image:    getImage(d.sprites, d.id),
          types:    d.types.map((t) => t.type.name),
          baseExp:  d.base_experience,
          hp:       getStat(d.stats, 'hp'),
          attack:   getStat(d.stats, 'attack'),
          defense:  getStat(d.stats, 'defense'),
          speed:    getStat(d.stats, 'speed'),
          spAtk:    getStat(d.stats, 'special-attack'),
          weight:   (d.weight / 10).toFixed(1),   // kg
          height:   (d.height / 10).toFixed(1),   // m
          price:    calculatePrice(d.base_experience),
        }))

        setPokemon(enriched)
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Error al conectar con PokéAPI')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchAll()
    return () => { cancelled = true }
  }, [])

  return { pokemon, loading, error }
}
