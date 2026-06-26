export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'

export type OrderItem = { name: string; img: string; price: number; qty: number }

export type Order = {
  order_id: string
  email: string
  name: string
  phone: string
  address: string
  city: string
  zip: string
  note: string
  courier: string
  shipping_cost: number
  voucher_code: string | null
  discount: number
  subtotal: number
  gross_amount: number
  status: 'pending' | 'paid' | 'failed' | 'expired' | 'cancelled' | 'refunded'
  payment_type: string | null
  created_at: string
  items: OrderItem[]
}

export async function fetchOrder(orderId: string): Promise<Order> {
  const res = await fetch(`${BACKEND_URL}/api/orders/${orderId}`)
  if (!res.ok) throw new Error('Pesanan tidak ditemukan')
  return res.json()
}

export async function fetchOrdersByEmail(email: string): Promise<Order[]> {
  const res = await fetch(`${BACKEND_URL}/api/orders?email=${encodeURIComponent(email)}`)
  if (!res.ok) throw new Error('Gagal mengambil riwayat pesanan')
  return res.json()
}

export const STATUS_LABEL: Record<Order['status'], string> = {
  pending: 'Menunggu pembayaran',
  paid: 'Dibayar',
  failed: 'Gagal',
  expired: 'Kedaluwarsa',
  cancelled: 'Dibatalkan',
  refunded: 'Dikembalikan',
}

export const STATUS_COLOR: Record<Order['status'], string> = {
  pending: 'text-amber-600 bg-amber-50',
  paid: 'text-emerald-700 bg-emerald-50',
  failed: 'text-red-500 bg-red-50',
  expired: 'text-mist bg-ink/5',
  cancelled: 'text-mist bg-ink/5',
  refunded: 'text-slate-blue bg-slate-blue/10',
}
