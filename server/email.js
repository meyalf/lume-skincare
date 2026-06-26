import nodemailer from 'nodemailer'

const hasSmtpConfig = !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)

let transporter = null
if (hasSmtpConfig) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

const formatRupiah = (n) => 'Rp ' + Number(n).toLocaleString('id-ID')

function buildOrderEmailHtml(order) {
  const rows = order.items.map(i => `
    <tr>
      <td style="padding:8px 0;color:#1C1C1E;font-size:14px;">${i.name} × ${i.qty}</td>
      <td style="padding:8px 0;text-align:right;color:#1C1C1E;font-size:14px;">${formatRupiah(i.price * i.qty)}</td>
    </tr>
  `).join('')

  return `
  <div style="font-family: 'DM Sans', Helvetica, Arial, sans-serif; background:#F9F8F6; padding:32px 0;">
    <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:16px;padding:40px;border:1px solid #eee;">
      <p style="font-style:italic;font-size:26px;color:#1C1C1E;margin:0 0 24px;">Lumé</p>
      <h1 style="font-size:20px;color:#1C1C1E;margin:0 0 8px;">Terima kasih, pesananmu sudah kami terima ✦</h1>
      <p style="color:#8E9AAB;font-size:13px;margin:0 0 24px;">Nomor pesanan: <strong style="color:#1C1C1E;">${order.order_id}</strong></p>

      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        ${rows}
      </table>
      <div style="border-top:1px solid #eee;padding-top:12px;">
        <table style="width:100%;font-size:13px;color:#8E9AAB;">
          <tr><td>Subtotal</td><td style="text-align:right;">${formatRupiah(order.subtotal)}</td></tr>
          <tr><td>Ongkir (${order.courier || '-'})</td><td style="text-align:right;">${formatRupiah(order.shipping_cost)}</td></tr>
          ${order.discount ? `<tr><td>Voucher (${order.voucher_code})</td><td style="text-align:right;">-${formatRupiah(order.discount)}</td></tr>` : ''}
          <tr><td style="color:#1C1C1E;font-weight:600;padding-top:8px;">Total</td><td style="text-align:right;color:#1C1C1E;font-weight:600;padding-top:8px;">${formatRupiah(order.gross_amount)}</td></tr>
        </table>
      </div>

      <div style="margin-top:24px;padding:16px 20px;background:#F2F1EF;border-radius:12px;">
        <p style="font-size:12px;color:#8E9AAB;margin:0 0 4px;text-transform:uppercase;letter-spacing:0.06em;">Dikirim ke</p>
        <p style="font-size:13px;color:#1C1C1E;margin:0;">${order.name} · ${order.phone}<br/>${order.address}, ${order.city} ${order.zip}</p>
      </div>

      <p style="font-size:12px;color:#8E9AAB;margin-top:28px;">Kamu bisa memantau status pesanan ini kapan saja lewat halaman riwayat pesanan di akun Lumé kamu.</p>
    </div>
  </div>
  `
}

/**
 * Sends the order confirmation email. If SMTP isn't configured (e.g. local dev
 * without credentials yet), it logs the email to the console instead of
 * throwing — so the rest of the flow (DB save, webhook) still works.
 */
export async function sendOrderConfirmationEmail(order) {
  const html = buildOrderEmailHtml(order)
  const subject = `Pesanan ${order.order_id} diterima — Lumé`

  if (!transporter) {
    console.log('\n[email] SMTP belum dikonfigurasi (.env). Email yang seharusnya terkirim:')
    console.log(`  To: ${order.email}`)
    console.log(`  Subject: ${subject}`)
    console.log('  (set SMTP_HOST/SMTP_USER/SMTP_PASS di server/.env untuk benar-benar mengirim)\n')
    return { sent: false, reason: 'smtp_not_configured' }
  }

  await transporter.sendMail({
    from: process.env.SMTP_FROM || '"Lumé Skincare" <no-reply@lume.id>',
    to: order.email,
    subject,
    html,
  })
  return { sent: true }
}
