// Composants d'interface partagés : fenêtre (modale), confirmation, notification, avatar.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useLang } from './i18n.jsx'

// ---------- Fenêtre modale (s'ouvre en bas de l'écran sur téléphone) ----------
let openCount = 0 // fenêtres ouvertes (une confirmation peut s'ouvrir par-dessus un formulaire)
export function Modal({ title, onClose, children }) {
  const { t } = useLang()
  const ref = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  // Une seule fois à l'ouverture : Échap pour fermer, focus sur le premier champ
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeRef.current()
    document.addEventListener('keydown', onKey)
    openCount += 1
    document.body.classList.add('no-scroll')
    ref.current?.querySelector('input, button.primary')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      openCount -= 1
      if (openCount === 0) document.body.classList.remove('no-scroll')
    }
  }, [])

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <div className="sheet-head">
          <h2>{title}</h2>
          <button type="button" className="icon-btn" aria-label={t.close} onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

// ---------- Confirmation (remplace window.confirm) ----------
const ConfirmContext = createContext(null)

export function ConfirmProvider({ children }) {
  const { t } = useLang()
  const [state, setState] = useState(null) // { title, text, confirmLabel, resolve }

  const confirm = useCallback(
    (opts) => new Promise((resolve) => setState({ ...opts, resolve })),
    []
  )
  const close = (answer) => {
    state?.resolve(answer)
    setState(null)
  }

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {state && (
        <Modal title={state.title} onClose={() => close(false)}>
          <p className="confirm-text">{state.text}</p>
          <div className="actions">
            <button type="button" className="btn danger-solid primary" onClick={() => close(true)}>
              {state.confirmLabel}
            </button>
            <button type="button" className="btn secondary" onClick={() => close(false)}>{t.keep}</button>
          </div>
        </Modal>
      )}
    </ConfirmContext.Provider>
  )
}
export const useConfirm = () => useContext(ConfirmContext)

// ---------- Notifications ----------
const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const show = useCallback((text) => {
    clearTimeout(timer.current)
    setToast({ text, id: Date.now() })
    timer.current = setTimeout(() => setToast(null), 3000)
  }, [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toast-zone" role="status" aria-live="polite">
        {toast && <div key={toast.id} className="toast">✓ {toast.text}</div>}
      </div>
    </ToastContext.Provider>
  )
}
export const useToast = () => useContext(ToastContext)

// ---------- Avatar avec initiales ----------
const tones = ['#1c8f5c', '#2f6fb5', '#b5642f', '#7a4fb3', '#b33f6a', '#2d8a8a', '#8a7a2d']
export function Avatar({ name, size = 40 }) {
  const words = (name || '?').trim().split(/\s+/)
  const initials = (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase()
  const tone = tones[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % tones.length]
  return (
    <span className="avatar" style={{ width: size, height: size, background: tone, fontSize: size * 0.38 }} aria-hidden="true">
      {initials}
    </span>
  )
}

// ---------- Champ de formulaire avec libellé et aide ----------
export function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}
