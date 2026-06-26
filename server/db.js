import Database from 'better-sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, 'lume.sqlite')

export const db = new Database(dbPath)
db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    order_id      TEXT PRIMARY KEY,
    email         TEXT NOT NULL,
    name          TEXT NOT NULL,
    phone         TEXT NOT NULL,
    address       TEXT NOT NULL,
    city          TEXT NOT NULL,
    zip           TEXT NOT NULL,
    note          TEXT,
    courier       TEXT,
    shipping_cost INTEGER NOT NULL DEFAULT 0,
    voucher_code  TEXT,
    discount      INTEGER NOT NULL DEFAULT 0,
    subtotal      INTEGER NOT NULL,
    gross_amount  INTEGER NOT NULL,
    status        TEXT NOT NULL DEFAULT 'pending', -- pending | paid | failed | expired | cancelled
    snap_token    TEXT,
    payment_type  TEXT,
    created_at    TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at    TEXT NOT NULL DEFAULT (datetime('now')),
    email_sent    INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id   TEXT NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
    name       TEXT NOT NULL,
    img        TEXT,
    price      INTEGER NOT NULL,
    qty        INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS vouchers (
    code        TEXT PRIMARY KEY,
    type        TEXT NOT NULL,   -- percent | fixed
    value       INTEGER NOT NULL,
    min_spend   INTEGER NOT NULL DEFAULT 0,
    max_uses    INTEGER,
    used_count  INTEGER NOT NULL DEFAULT 0,
    active      INTEGER NOT NULL DEFAULT 1
  );

  CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(email);
`)

// Seed a couple of demo vouchers if table is empty — replace/remove for production
const voucherCount = db.prepare('SELECT COUNT(*) AS c FROM vouchers').get().c
if (voucherCount === 0) {
  const insert = db.prepare(`
    INSERT INTO vouchers (code, type, value, min_spend, max_uses) VALUES (?, ?, ?, ?, ?)
  `)
  insert.run('LUME10', 'percent', 10, 0, null)
  insert.run('WELCOME20K', 'fixed', 20000, 100000, null)
}

export function createOrder(order) {
  const insertOrder = db.prepare(`
    INSERT INTO orders
      (order_id, email, name, phone, address, city, zip, note, courier, shipping_cost,
       voucher_code, discount, subtotal, gross_amount, status)
    VALUES
      (@order_id, @email, @name, @phone, @address, @city, @zip, @note, @courier, @shipping_cost,
       @voucher_code, @discount, @subtotal, @gross_amount, 'pending')
  `)
  const insertItem = db.prepare(`
    INSERT INTO order_items (order_id, name, img, price, qty) VALUES (?, ?, ?, ?, ?)
  `)

  const tx = db.transaction(() => {
    insertOrder.run(order)
    for (const item of order.items) {
      insertItem.run(order.order_id, item.name, item.img, item.price, item.qty)
    }
  })
  tx()
}

export function getOrder(orderId) {
  const order = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId)
  if (!order) return null
  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId)
  return { ...order, items }
}

export function getOrdersByEmail(email) {
  const orders = db.prepare('SELECT * FROM orders WHERE email = ? ORDER BY created_at DESC').all(email)
  const itemsStmt = db.prepare('SELECT * FROM order_items WHERE order_id = ?')
  return orders.map(o => ({ ...o, items: itemsStmt.all(o.order_id) }))
}

export function updateOrderStatus(orderId, status, extra = {}) {
  const fields = ['status = @status', "updated_at = datetime('now')"]
  const params = { order_id: orderId, status, ...extra }
  for (const key of Object.keys(extra)) fields.push(`${key} = @${key}`)
  db.prepare(`UPDATE orders SET ${fields.join(', ')} WHERE order_id = @order_id`).run(params)
}

export function markEmailSent(orderId) {
  db.prepare(`UPDATE orders SET email_sent = 1 WHERE order_id = ?`).run(orderId)
}

export function getVoucher(code) {
  return db.prepare('SELECT * FROM vouchers WHERE code = ? AND active = 1').get(code.toUpperCase())
}

export function incrementVoucherUse(code) {
  db.prepare('UPDATE vouchers SET used_count = used_count + 1 WHERE code = ?').run(code.toUpperCase())
}
