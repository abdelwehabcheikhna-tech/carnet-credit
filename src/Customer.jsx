import { useEffect, useMemo, useState } from 'react'
import { listTransactions, addTransaction, updateTransaction, deleteTransaction, updateCustomer, deleteCustomer } from './data.js'
import { whatsappLink, cleanPhone, prettyPhone } from './format.js'
import { useLang } from './i18n.jsx'
import { Avatar, Field, Modal, useConfirm, useToast } from './ui.jsx'

const signed = (op) => (op.kind === 'debt' ? Number(op.amount) : -Number(op.amount))

export default function Customer({ customer, shopName, onBack, onUpdate, onDeleted }) {
  const { t, money, date, err } = useLang()
  const toast = useToast()
  const confirm = useConfirm()
  const [tx, setTx] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(null) // null | 'debt' | 'payment' | 'client' | { op }

  async function load() {
    try {
      setTx((await listTransactions(customer.id)).map((o) => ({ ...o, amount: Number(o.amount) })))
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }
  useEffect(() => { load() }, [customer.id])

  const balance = useMemo(() => tx.reduce((s, op) => s + signed(op), 0), [tx])
  const wa = whatsappLink(customer.name, customer.phone, balance, shopName)

  async function deleteCustomer() {
    const ok = await confirm({
      title: t.confirmDelClientTitle(customer.name),
      text: t.confirmDelClientText(tx.length),
      confirmLabel: t.delClient,
    })
    if (!ok) return
    try {
      await deleteCustomer(customer.id)
      toast(t.toastClientDeleted(customer.name))
      onDeleted()
    } catch (e) {
      setForm(null)
      setError(e.message)
    }
  }

  async function deleteOp(op) {
    const ok = await confirm({
      title: t.confirmDelOpTitle(op.kind, money(op.amount)),
      text: t.confirmDelOpText(customer.name),
      confirmLabel: t.confirmDelOpBtn(op.kind),
    })
    if (!ok) return
    try {
      await deleteTransaction(op.id)
      setForm(null)
      toast(t.toastOpDeleted)
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  const status = balance > 0 ? 'owes' : balance < 0 ? 'advance' : 'zero'

  return (
    <>
      <button className="back" onClick={onBack}><span className="arrow" aria-hidden="true">←</span> {t.back}</button>

      <section className="profile">
        <div className="profile-head">
          <Avatar name={customer.name} size={52} />
          <div className="who">
            <h1 dir="auto">{customer.name}</h1>
            {customer.phone && <div className="phone" dir="ltr">{prettyPhone(customer.phone)}</div>}
          </div>
          <button className="btn secondary" onClick={() => setForm('client')}>{t.edit}</button>
        </div>

        <div className={`balance ${status === 'owes' ? '' : 'zero'}`} aria-live="polite">
          <div className="balance-label">
            {status === 'owes' ? t.stillOwes : status === 'advance' ? t.advance : t.allPaid}
          </div>
          <div className={`balance-amount num ${status === 'owes' ? 'due' : 'ok'}`}>
            {loading ? '…' : money(balance)}
          </div>
        </div>

        <div className="profile-actions">
          <button className="btn debt" onClick={() => setForm('debt')}>+ {t.addDebt}</button>
          <button className="btn primary" onClick={() => setForm('payment')}>{t.addPayment}</button>
          {balance > 0 && (wa ? (
            <a className="btn wa" href={wa} target="_blank" rel="noreferrer">💬 {t.remind}</a>
          ) : (
            <div className="hint-box">
              <span>{t.noPhone}</span>
              <button className="link-btn" onClick={() => setForm('client')}>{t.addPhone}</button>
            </div>
          ))}
        </div>
      </section>

      {error && <p className="error" role="alert" style={{ marginTop: 12 }}>{err(error)}</p>}

      <div className="section-title"><h3>{t.history}</h3></div>

      {loading && <p className="notice">{t.loading}</p>}
      {!loading && tx.length === 0 && (
        <div className="empty small">
          <h3>{t.noOpsTitle}</h3>
          <p>{t.noOpsText}</p>
        </div>
      )}

      {tx.length > 0 && (
        <ul className="ops">
          {tx.map((op) => (
            <li key={op.id}>
              <span className={`op-icon ${op.kind}`} aria-hidden="true">{op.kind === 'debt' ? '↑' : '↓'}</span>
              <span className="op-main">
                <span className="op-title">{op.kind === 'debt' ? t.debt : t.payment}</span>
                {op.note && <span className="op-note" dir="auto">{op.note}</span>}
                <span className="op-date">{date(op.created_at)}</span>
              </span>
              <span className={`op-amount num ${op.kind === 'debt' ? 'due' : 'ok'}`}>
                {op.kind === 'debt' ? '+' : '−'} {money(op.amount)}
              </span>
              <button className="icon-btn" aria-label={`${t.edit} · ${op.kind === 'debt' ? t.debt : t.payment} ${money(op.amount)}`}
                      onClick={() => setForm({ op })}>✎</button>
            </li>
          ))}
        </ul>
      )}

      {(form === 'debt' || form === 'payment') && (
        <OpForm kind={form} customer={customer} balance={balance} onClose={() => setForm(null)}
                onSaved={(amount) => {
                  setForm(null)
                  toast(form === 'debt' ? t.toastDebtAdded(money(amount)) : t.toastPaymentAdded(money(amount)))
                  load()
                }} />
      )}

      {form?.op && (
        <OpForm op={form.op} kind={form.op.kind} customer={customer} balance={balance}
                onClose={() => setForm(null)} onDelete={() => deleteOp(form.op)}
                onSaved={() => { setForm(null); toast(t.toastOpSaved); load() }} />
      )}

      {form === 'client' && (
        <ClientForm customer={customer} onClose={() => setForm(null)} onDelete={deleteCustomer}
                    onSaved={(c) => { setForm(null); onUpdate(c); toast(t.toastClientSaved) }} />
      )}
    </>
  )
}

// Ajout ou modification d'une dette / d'un paiement
function OpForm({ kind, op, customer, balance, onClose, onSaved, onDelete }) {
  const { t, money, date, err } = useLang()
  const [amount, setAmount] = useState(op ? String(op.amount) : '')
  const [note, setNote] = useState(op?.note || '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const n = Number(amount)
  const base = op ? balance - signed(op) : balance
  const after = n > 0 ? base + (kind === 'debt' ? n : -n) : null

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const body = { amount: n, note: note.trim() || null }
    try {
      if (!(n > 0)) throw new Error('Le montant doit être positif')
      if (op) await updateTransaction(op.id, body)
      else await addTransaction(customer.id, { ...body, kind })
      onSaved(n)
    } catch (e2) {
      setError(e2.message)
      setBusy(false)
    }
  }

  const title = op ? t.editOpTitle(kind, date(op.created_at))
    : kind === 'debt' ? t.newDebtTitle(customer.name) : t.newPaymentTitle(customer.name)

  return (
    <Modal title={title} onClose={onClose}>
      <form className="form" onSubmit={submit}>
        <Field label={t.amount}>
          <input className="big num" required type="number" min="0.01" step="0.01" inputMode="decimal"
                 dir="ltr" placeholder="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </Field>
        <Field label={kind === 'debt' ? t.debtNote : t.paymentNote}>
          <input placeholder={kind === 'debt' ? t.debtNotePh : t.paymentNotePh}
                 value={note} onChange={(e) => setNote(e.target.value)} />
        </Field>
        {after !== null && <div className="preview num">{t.balanceAfter(`${after < 0 ? '−' : ''}${money(after)}`)}</div>}
        {error && <p className="error" role="alert">{err(error)}</p>}
        <div className="actions">
          <button className={`btn ${kind === 'debt' ? 'debt' : 'primary'}`} disabled={busy}>
            {op ? t.saveChanges : kind === 'debt' ? t.saveDebt : t.savePayment}
          </button>
          <button type="button" className="btn secondary" onClick={onClose}>{t.cancel}</button>
          {op && <button type="button" className="btn danger-text" onClick={onDelete}>{t.delOp(kind)}</button>}
        </div>
      </form>
    </Modal>
  )
}

// Modification du nom / téléphone, et suppression du client
function ClientForm({ customer, onClose, onSaved, onDelete }) {
  const { t, err } = useLang()
  const [name, setName] = useState(customer.name)
  const [phone, setPhone] = useState(customer.phone || '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (!name.trim()) throw new Error('Le nom est obligatoire')
      onSaved(await updateCustomer(customer.id, { name: name.trim(), phone: cleanPhone(phone) || null }))
    } catch (e2) {
      setError(e2.message)
      setBusy(false)
    }
  }

  return (
    <Modal title={t.editClient} onClose={onClose}>
      <form className="form" onSubmit={submit}>
        <Field label={t.clientName}>
          <input required value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label={t.phone} hint={t.phoneHint}>
          <input inputMode="tel" dir="ltr" placeholder={t.phonePh} value={phone}
                 onChange={(e) => setPhone(e.target.value)} />
        </Field>
        {error && <p className="error" role="alert">{err(error)}</p>}
        <div className="actions">
          <button className="btn primary" disabled={busy}>{t.saveChanges}</button>
          <button type="button" className="btn secondary" onClick={onClose}>{t.cancel}</button>
          <button type="button" className="btn danger-text" onClick={onDelete}>{t.delClient}</button>
        </div>
      </form>
    </Modal>
  )
}
