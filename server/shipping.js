/**
 * Dynamic shipping cost.
 *
 * RajaOngkir's newer "Komerce" API needs an account + API key
 * (https://collaborator.komerce.id/), plus the destination's RajaOngkir
 * city/district ID — not just a city name. That mapping is a real product
 * decision (do you let users search their city, or use a postal-code
 * lookup?), so this file:
 *
 *   1. Calls the real RajaOngkir Komerce API when RAJAONGKIR_API_KEY is set.
 *   2. Otherwise falls back to a static per-province rate table, so checkout
 *      keeps working in dev/demo without a key.
 *
 * Swap FALLBACK_RATES for real numbers from your courier contracts, and wire
 * up a city autocomplete (RajaOngkir has a /destination/domestic-destination
 * search endpoint) when you're ready to go live with real-time rates.
 */

const RAJAONGKIR_BASE = 'https://rajaongkir.komerce.id/api/v1'

const COURIERS = [
  { code: 'jne', label: 'JNE Regular' },
  { code: 'jnt', label: 'J&T Express' },
  { code: 'sicepat', label: 'SiCepat' },
]

// Rough per-courier base cost by region tier, in IDR. Used only when no
// RajaOngkir API key is configured.
const FALLBACK_RATES = {
  jabodetabek: { jne: 12000, jnt: 11000, sicepat: 10000 },
  jawa: { jne: 18000, jnt: 17000, sicepat: 17000 },
  luar_jawa: { jne: 32000, jnt: 30000, sicepat: 35000 },
}

const JABODETABEK = ['jakarta', 'bekasi', 'depok', 'tangerang', 'bogor']
const JAWA_KEYWORDS = ['bandung', 'semarang', 'surabaya', 'yogyakarta', 'malang', 'solo', 'cirebon', 'jawa']

function guessRegionTier(city) {
  const c = city.toLowerCase()
  if (JABODETABEK.some(k => c.includes(k))) return 'jabodetabek'
  if (JAWA_KEYWORDS.some(k => c.includes(k))) return 'jawa'
  return 'luar_jawa'
}

async function getFallbackRates(city) {
  const tier = guessRegionTier(city)
  const rates = FALLBACK_RATES[tier]
  return COURIERS.map(c => ({
    courier: c.code,
    service: c.label,
    cost: rates[c.code],
    etd: tier === 'jabodetabek' ? '1-2 hari' : tier === 'jawa' ? '2-3 hari' : '3-6 hari',
  }))
}

async function getRajaOngkirRates({ destinationId, weight }) {
  const results = []
  for (const courier of COURIERS) {
    const url = `${RAJAONGKIR_BASE}/calculate/domestic-cost?origin=${process.env.RAJAONGKIR_ORIGIN_ID}&destination=${destinationId}&weight=${weight}&courier=${courier.code}`
    const res = await fetch(url, {
      headers: { key: process.env.RAJAONGKIR_API_KEY },
    })
    if (!res.ok) continue
    const json = await res.json()
    for (const service of json?.data || []) {
      results.push({
        courier: courier.code,
        service: `${courier.label} - ${service.service}`,
        cost: service.cost,
        etd: service.etd,
      })
    }
  }
  return results
}

/**
 * @param {{ city: string, zip: string, destinationId?: string, weight?: number }} params
 *   destinationId is the RajaOngkir-specific location id (needed for the real
 *   API). Pass it from a city-search/autocomplete step on the frontend once
 *   that's wired up; until then we use the static fallback by city name.
 */
export async function getShippingOptions({ city, zip, destinationId, weight = 1000 }) {
  if (process.env.RAJAONGKIR_API_KEY && destinationId) {
    try {
      const rates = await getRajaOngkirRates({ destinationId, weight })
      if (rates.length) return { source: 'rajaongkir', options: rates }
    } catch (err) {
      console.error('[shipping] RajaOngkir gagal, pakai fallback:', err.message)
    }
  }
  const options = await getFallbackRates(city)
  return { source: 'fallback', options }
}
