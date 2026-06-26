import midtransClient from 'midtrans-client'
import crypto from 'crypto'

const isProduction = process.env.MIDTRANS_IS_PRODUCTION === 'true'

const snap = new midtransClient.Snap({
  isProduction,
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.MIDTRANS_CLIENT_KEY,
})

/**
 * Creates a Snap transaction token for the order.
 * order_id must be unique per attempt — Midtrans rejects re-using an order_id
 * that's already in a final state, so we suffix retries upstream if needed.
 */
export async function createSnapTransaction({ order_id, gross_amount, customer, items }) {
  const parameter = {
    transaction_details: {
      order_id,
      gross_amount,
    },
    customer_details: {
      first_name: customer.name,
      email: customer.email,
      phone: customer.phone,
      shipping_address: {
        first_name: customer.name,
        phone: customer.phone,
        address: customer.address,
        city: customer.city,
        postal_code: customer.zip,
        country_code: 'IDN',
      },
    },
    item_details: items,
  }

  const transaction = await snap.createTransaction(parameter)
  return transaction.token // snap_token
}

/**
 * Verifies the signature_key Midtrans sends in webhook notifications.
 * signature_key = SHA512(order_id + status_code + gross_amount + server_key)
 * NEVER trust a webhook payload without this check — anyone could POST a fake
 * "settlement" notification otherwise.
 */
export function verifySignature({ order_id, status_code, gross_amount, signature_key }) {
  const expected = crypto
    .createHash('sha512')
    .update(order_id + status_code + gross_amount + process.env.MIDTRANS_SERVER_KEY)
    .digest('hex')
  return expected === signature_key
}

/**
 * Maps Midtrans transaction_status + fraud_status to our internal order status.
 */
export function mapMidtransStatus(transaction_status, fraud_status) {
  switch (transaction_status) {
    case 'capture':
      return fraud_status === 'challenge' ? 'pending' : 'paid'
    case 'settlement':
      return 'paid'
    case 'pending':
      return 'pending'
    case 'deny':
    case 'failure':
      return 'failed'
    case 'cancel':
      return 'cancelled'
    case 'expire':
      return 'expired'
    case 'refund':
    case 'partial_refund':
      return 'refunded'
    default:
      return 'pending'
  }
}
