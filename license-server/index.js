/**
 * Simple License Server Example
 * - Node + Express + SQLite (for demo)
 * - Endpoints: POST /generate  -> { key, expires }
 *              POST /validate  -> { valid, reason?, expires?, buyerEmail?, projectId? }
 *
 * THIS IS A REFERENCE IMPLEMENTATION FOR DEMO PURPOSES. Harden before production.
 */

require('dotenv').config()
const express = require('express')
const crypto = require('crypto')
const bodyParser = require('body-parser')
const fs = require('fs')
const path = require('path')
const sqlite3 = require('sqlite3').verbose()

const app = express()
app.use(bodyParser.json())

const SECRET = process.env.LICENSE_SECRET || 'CHANGE_THIS_SECRET'
const PORT = process.env.PORT || 4000
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'license.db')

// Ensure DB file exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, '')
}

const db = new sqlite3.Database(DB_FILE)

// Create table if not exists
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS licenses (
    key TEXT PRIMARY KEY,
    projectId TEXT,
    buyerEmail TEXT,
    expires INTEGER
  )`)
})

function generateKey(projectId, buyerEmail, days = 365) {
  const payload = `${projectId}|${buyerEmail}|${Date.now()}`
  const h = crypto.createHmac('sha256', SECRET).update(payload).digest('hex')
  const key = Buffer.from(h).toString('base64')
  const expires = Date.now() + days * 24 * 3600 * 1000
  db.run('INSERT INTO licenses(key, projectId, buyerEmail, expires) VALUES (?, ?, ?, ?)', [key, projectId, buyerEmail, expires], (err) => {
    if (err) console.error('DB insert error', err)
  })
  return { key, expires }
}

app.post('/generate', (req, res) => {
  const { projectId, buyerEmail, days } = req.body
  if (!projectId || !buyerEmail) return res.status(400).json({ error: 'missing' })
  const result = generateKey(projectId, buyerEmail, days || 365)
  res.json(result)
})

app.post('/validate', (req, res) => {
  const { key, projectId } = req.body
  if (!key) return res.json({ valid: false, reason: 'no_key' })
  db.get('SELECT key, projectId, buyerEmail, expires FROM licenses WHERE key = ?', [key], (err, row) => {
    if (err) return res.status(500).json({ valid: false, reason: 'db_error' })
    if (!row) return res.json({ valid: false, reason: 'not_found' })
    if (projectId && row.projectId !== projectId) return res.json({ valid: false, reason: 'project_mismatch' })
    if (row.expires < Date.now()) return res.json({ valid: false, reason: 'expired' })
    return res.json({ valid: true, expires: row.expires, buyerEmail: row.buyerEmail, projectId: row.projectId })
  })
})

app.listen(PORT, () => console.log(`License server running on port ${PORT}`))
