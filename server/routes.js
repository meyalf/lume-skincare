import express from 'express'
import {
  createOrder, getOrder, getOrdersByEmail,
  updateOrderStatus, markEmailSent, getVoucher, incrementVoucherUse,
} from './db.js'
import { createSnapTransaction, verifySignature, mapMidtransStatus } from './midtrans.js'
import { sendOrderConfirmationEmail } from './email.js'
import { getShippingOptions } from './shipping.js'

export const router = express.Router()

// ---------------------------------------------------------------------------
// POST /api/vouchers/validate  { code, subtotal }
// ---------------------------------------------------------------------------
router.post('/vouchers/validate', (req, res) => {
  const { code, subtotal } = req.body
  if (!code) return res.status(400).json({ valid: false, message: 'Kode wajib diisi' })

  const voucher = getVoucher(code)
  if (!voucher) return res.json({ valid: false, message: 'Kode promo tidak ditemukan' })
  if (voucher.max_uses && voucher.used_count >= voucher.max_uses) {
    return res.json({ valid: false, message: 'Kode promo sudah habis dipakai' })
  }
  if (subtotal < voucher.min_spend) {
    return res.json({
      valid: false,
      message: `Minimum belanja Rp ${voucher.min_spend.toLocaleString('id-ID')} untuk pakai kode ini`,
    })
  }

  const discount = voucher.type === 'percent'
    ? Math.round(subtotal * (voucher.value / 100))
    : voucher.value

  res.json({ valid: true, code: voucher.code, type: voucher.type, value: voucher.value, discount })
})

// ---------------------------------------------------------------------------
// POST /api/shipping/cost  { city, zip, destinationId? }
// ---------------------------------------------------------------------------
router.post('/shipping/cost', async (req, res) => {
  try {
    const { city, zip, destinationId } = req.body
    if (!city) return res.status(400).json({ error: 'city wajib diisi' })
    const result = await getShippingOptions({ city, zip, destinationId })
    res.json(result)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Gagal menghitung ongkir' })
  }
})

// ---------------------------------------------------------------------------
// POST /api/create-transaction
// ---------------------------------------------------------------------------
router.post('/create-transaction', async (req, res) => {
  try {
    const { order_id, customer, items, shipping, voucher_code } = req.body

    if (!order_id || !customer?.email || !items?.length || !shipping) {
      return res.status(400).json({ error: 'Payload tidak lengkap' })
    }

    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

    let discount = 0
    if (voucher_code) {
      const voucher = getVoucher(voucher_code)
      if (voucher && subtotal >= voucher.min_spend && (!voucher.max_uses || voucher.used_count < voucher.max_uses)) {
        discount = voucher.type === 'percent' ? Math.round(subtotal * (voucher.value / 100)) : voucher.value
      }
    }

    const gross_amount = Math.max(subtotal + shipping.cost - discount, 0)

    // Persist the order as "pending" BEFORE asking Midtrans for a token.
    // This is what makes "riwayat pesanan" and the confirmation page work
    // even before payment completes, and gives the webhook something to
    // update later instead of trusting the frontend's word for it.
    createOrder({
      order_id,
      email: customer.email,
      name: customer.name,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      zip: customer.zip,
      note: customer.note || '',
      courier: shipping.name,
      shipping_cost: shipping.cost,
      voucher_code: voucher_code || null,
      discount,
      subtotal,
      gross_amount,
      items: items.map(i => ({ name: i.name, img: i.img, price: i.price, qty: i.quantity })),
    })

    if (voucher_code && discount > 0) incrementVoucherUse(voucher_code)

    const snap_token = await createSnapTransaction({
      order_id,
      gross_amount,
      customer,
      items: [
        ...items.map(i => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity })),
        { id: 'shipping', name: `Ongkir - ${shipping.name}`, price: shipping.cost, quantity: 1 },
        ...(discount > 0 ? [{ id: 'discount', name: `Voucher ${voucher_code}`, price: -discount, quantity: 1 }] : []),
      ],
    })

    updateOrderStatus(order_id, 'pending', { snap_token })

    res.json({ snap_token, order_id })
  } catch (err) {
    console.error('[create-transaction]', err)
    res.status(500).json({ error: 'Gagal membuat transaksi' })
  }
})

// ---------------------------------------------------------------------------
// POST /api/midtrans-webhook  (Midtrans calls this server-to-server)
// ---------------------------------------------------------------------------
router.post('/midtrans-webhook', async (req, res) => {
  try {
    const { order_id, status_code, gross_amount, signature_key, transaction_status, fraud_status, payment_type } = req.body

    if (!verifySignature({ order_id, status_code, gross_amount, signature_key })) {
      console.warn('[webhook] Invalid signature for', order_id)
      return res.status(403).json({ error: 'Invalid signature' })
    }

    const status = mapMidtransStatus(transaction_status, fraud_status)
    updateOrderStatus(order_id, status, { payment_type: payment_type || null })

    if (status === 'paid') {
      const order = getOrder(order_id)
      if (order && !order.email_sent) {
        try {
          await sendOrderConfirmationEmail(order)
          markEmailSent(order_id)
        } catch (emailErr) {
          // Don't fail the webhook response over email — Midtrans will retry
          // the notification if we return non-2xx, which would duplicate
          // processing. Log and let it be retried/fixed separately.
          console.error('[webhook] Gagal kirim email konfirmasi:', emailErr)
        }
      }
    }

    // Midtrans expects a 200 to consider the notification delivered.
    res.status(200).json({ received: true })
  } catch (err) {
    console.error('[webhook]', err)
    res.status(500).json({ error: 'Webhook processing failed' })
  }
})

// ---------------------------------------------------------------------------
// GET /api/orders/:orderId
// ---------------------------------------------------------------------------
router.get('/orders/:orderId', (req, res) => {
  const order = getOrder(req.params.orderId)
  if (!order) return res.status(404).json({ error: 'Pesanan tidak ditemukan' })
  res.json(order)
})

// ---------------------------------------------------------------------------
// GET /api/orders?email=...
// ---------------------------------------------------------------------------
router.get('/orders', (req, res) => {
  const { email } = req.query
  if (!email) return res.status(400).json({ error: 'email wajib diisi' })
  res.json(getOrdersByEmail(email))
})
