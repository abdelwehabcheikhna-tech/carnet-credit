import { useState } from 'react'
import { signIn, signUp } from './data.js'
import { useLang, LangSwitch } from './i18n.jsx'
import { Field } from './ui.jsx'

export default function Login() {
  const { t, err } = useLang()
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [shopName, setShopName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)
  const signup = mode === 'signup'

  function switchTo(m) {
    setMode(m)
    setMsg('')
    setInfo('')
  }

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setMsg('')
    try {
      if (signup) {
        if (shopName.trim().length < 2) throw new Error('Indique le nom de la boutique')
        const { needsConfirmation } = await signUp(email, password, shopName)
        if (needsConfirmation) {
          setInfo(t.signupConfirm)
          setMode('login')
          setPassword('')
          setBusy(false)
        }
        // sinon la session s'ouvre et App passe à l'accueil
      } else {
        await signIn(email, password)
      }
    } catch (e2) {
      setMsg(e2.message)
      setBusy(false)
    }
  }

  return (
    <div className="auth">
      <div className="auth-card">
        <div className="auth-top">
          <span className="auth-brand"><span className="shop-logo" aria-hidden="true">📒</span>{t.appName}</span>
          <LangSwitch />
        </div>

        <div className="tabs" role="tablist">
          <button type="button" role="tab" aria-selected={!signup} onClick={() => switchTo('login')}>{t.loginTab}</button>
          <button type="button" role="tab" aria-selected={signup} onClick={() => switchTo('signup')}>{t.signupTab}</button>
        </div>

        <h1>{signup ? t.signupTitle : t.loginTitle}</h1>
        <p className="sub">{signup ? t.signupSub : t.loginSub}</p>

        <form className="form" onSubmit={submit}>
          {signup && (
            <Field label={t.shopName} hint={t.shopNameHint}>
              <input required minLength={2} maxLength={80} autoFocus placeholder={t.shopNamePh}
                     value={shopName} onChange={(e) => setShopName(e.target.value)} />
            </Field>
          )}
          <Field label={t.email}>
            <input type="email" dir="ltr" required autoComplete="email" placeholder={t.emailPh}
                   value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Field label={t.password} hint={signup ? t.passwordHint : null}>
            <input type="password" required minLength={6}
                   autoComplete={signup ? 'new-password' : 'current-password'}
                   value={password} onChange={(e) => setPassword(e.target.value)} />
          </Field>
          {info && <p className="notice" role="status">{info}</p>}
          {msg && <p className="error" role="alert">{err(msg)}</p>}
          <button className="btn primary block" disabled={busy}>
            {busy ? (signup ? t.signingUp : t.loggingIn) : (signup ? t.signup : t.login)}
          </button>
        </form>

        <ul className="pitch">
          <li><span aria-hidden="true">📒</span>{t.pitch1}</li>
          <li><span aria-hidden="true">💬</span>{t.pitch2}</li>
          <li><span aria-hidden="true">🌍</span>{t.pitch3}</li>
        </ul>
      </div>
    </div>
  )
}
