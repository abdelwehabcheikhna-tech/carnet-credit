import { useEffect, useMemo, useState } from 'react'
import { listCustomers, addCustomer } from './data.js'
import { cleanPhone, prettyPhone } from './format.js'
import { useLang } from './i18n.jsx'
import { Avatar, Field, Modal, useToast } from './ui.jsx'

export default function Home({ onOpen }) {
  const { t, money, err } = useLang()
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [adding, setAdding] = useState(false)

  async function load() {
    try {
      setRows((await listCustomers()).map((r) => ({ ...r, balance: Number(r.balance) })))
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  const total = useMemo(() => rows.reduce((s, r) => s + Math.max(0, Number(r.balance)), 0), [rows])
  const owing = rows.filter((r) => Number(r.balance) > 0).length
  const query = q.trim().toLowerCase()
  const shown = rows.filter((r) => r.name.toLowerCase().includes(query))

  return (
    <>
      <section className="hero" aria-live="polite">
        <div className="hero-label">{t.totalDue}</div>
        <div className="hero-amount num">{loading ? '…' : money(total)}</div>
        <div className="hero-sub">{loading ? t.loading : t.owingCount(owing)}</div>
      </section>

      {error && <p className="error" role="alert">{err(error)}</p>}

      {!loading && rows.length === 0 ? (
        <div className="empty">
          <div className="empty-icon" aria-hidden="true">📒</div>
          <h3>{t.emptyTitle}</h3>
          <p>{t.emptyText}</p>
          <button className="btn primary" onClick={() => setAdding(true)}>+ {t.addFirst}</button>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <label className="search">
              <span aria-hidden="true">🔍</span>
              <input type="search" placeholder={t.search} aria-label={t.search}
                     value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <button className="btn primary" onClick={() => setAdding(true)}>+ {t.newClient}</button>
          </div>

          <div className="section-title">
            <h3>{t.clientsCount(shown.length)}</h3>
          </div>

          {loading && <p className="notice">{t.loading}</p>}
          {!loading && shown.length === 0 && <p className="notice">{t.noMatch(q.trim())}</p>}

          {shown.length > 0 && (
            <ul className="clients">
              {shown.map((c) => {
                const b = Number(c.balance)
                return (
                  <li key={c.id}>
                    <button className="client" onClick={() => onOpen(c)}>
                      <Avatar name={c.name} />
                      <span className="client-main">
                        <span className="client-name" dir="auto">{c.name}</span>
                        {c.phone && <span className="client-phone" dir="ltr">{prettyPhone(c.phone)}</span>}
                      </span>
                      <span className="client-amount">
                        {b > 0 ? (
                          <><strong className="due num">{money(b)}</strong><small>{t.owes}</small></>
                        ) : b < 0 ? (
                          <><strong className="ok num">{money(b)}</strong><small>{t.inCredit}</small></>
                        ) : (
                          <span className="pill ok">{t.upToDate}</span>
                        )}
                      </span>
                      <span className="chev" aria-hidden="true">›</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </>
      )}

      {rows.length > 0 && (
        <button className="btn primary fab" onClick={() => setAdding(true)}>+ {t.newClient}</button>
      )}

      {adding && (
        <NewClient
          onClose={() => setAdding(false)}
          onCreated={(c) => {
            setAdding(false)
            toast(t.toastClientAdded(c.name))
            onOpen({ ...c, balance: 0 })
          }}
        />
      )}
    </>
  )
}

function NewClient({ onClose, onCreated }) {
  const { t, err } = useLang()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const body = { name: name.trim(), phone: cleanPhone(phone) || null }
    try {
      if (!body.name) throw new Error('Le nom est obligatoire')
      const { id } = await addCustomer(body)
      onCreated({ id, ...body })
    } catch (e2) {
      setError(e2.message)
      setBusy(false)
    }
  }

  return (
    <Modal title={t.newClient} onClose={onClose}>
      <form className="form" onSubmit={submit}>
        <Field label={t.clientName}>
          <input required placeholder={t.clientNamePh} value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label={t.phone} hint={t.phoneHint}>
          <input inputMode="tel" dir="ltr" autoComplete="off" placeholder={t.phonePh}
                 value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Field>
        {error && <p className="error" role="alert">{err(error)}</p>}
        <div className="actions">
          <button className="btn primary" disabled={busy}>{t.addClient}</button>
          <button type="button" className="btn secondary" onClick={onClose}>{t.cancel}</button>
        </div>
      </form>
    </Modal>
  )
}
