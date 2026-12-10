import { useEffect, useState } from 'react'
import { supabase, configOk } from './supabase.js'
import { getShopName, signOut } from './data.js'
import { useLang, LangSwitch } from './i18n.jsx'
import Login from './Login.jsx'
import Home from './Home.jsx'
import Customer from './Customer.jsx'

export default function App() {
  const { t } = useLang()
  const [session, setSession] = useState(null)
  const [shopName, setShopName] = useState('')
  const [loading, setLoading] = useState(configOk)
  const [customer, setCustomer] = useState(null) // client ouvert (ou null = accueil)

  useEffect(() => {
    if (!configOk) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
      if (!s) setCustomer(null)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  // Nom de la boutique, lu dans la table profiles
  const userId = session?.user?.id
  useEffect(() => {
    if (!userId) return setShopName('')
    getShopName(userId)
      .then((name) => setShopName(name || session.user.user_metadata?.shop_name || ''))
      .catch(() => setShopName(session.user.user_metadata?.shop_name || ''))
  }, [userId])

  // Revenir en haut de la page à chaque changement d'écran
  useEffect(() => { window.scrollTo(0, 0) }, [customer?.id])

  if (!configOk) {
    return (
      <div className="auth">
        <div className="auth-card">
          <div className="auth-top">
            <span className="auth-brand"><span className="shop-logo" aria-hidden="true">📒</span>{t.appName}</span>
            <LangSwitch />
          </div>
          <h1>{t.configTitle}</h1>
          <p className="sub">{t.configText}</p>
          <pre className="code" dir="ltr">{'VITE_SUPABASE_URL=https://…supabase.co\nVITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_…'}</pre>
          <p className="sub">{t.configRestart}</p>
        </div>
      </div>
    )
  }

  if (loading) return <div className="center">{t.loading}</div>
  if (!session) return <Login />

  const shop = shopName || t.myShop

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="shop">
            <span className="shop-logo" aria-hidden="true">{shop.trim()[0]?.toUpperCase()}</span>
            <span className="shop-text">
              <strong dir="auto">{shop}</strong>
              <small>{t.appName}</small>
            </span>
          </div>
          <LangSwitch />
          <button className="logout" onClick={signOut} aria-label={t.logout} title={t.logout}>
            <span className="logout-icon" aria-hidden="true">⎋</span>
            <span className="logout-text">{t.logout}</span>
          </button>
        </div>
      </header>
      <main>
        {customer ? (
          <Customer customer={customer} shopName={shopName} onBack={() => setCustomer(null)}
                    onUpdate={(c) => setCustomer({ ...customer, ...c })}
                    onDeleted={() => setCustomer(null)} />
        ) : (
          <Home onOpen={setCustomer} />
        )}
      </main>
    </>
  )
}
