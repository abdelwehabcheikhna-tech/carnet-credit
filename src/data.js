// Accès aux données Supabase. Chaque fonction renvoie les données ou lève une erreur
// dont le message est traduit à l'affichage (voir errors dans i18n.jsx).
import { supabase } from './supabase.js'

function check({ data, error }) {
  if (error) throw new Error(error.message)
  return data
}

// ---------- Compte ----------
export async function signIn(email, password) {
  return check(await supabase.auth.signInWithPassword({ email: email.trim(), password }))
}

// Renvoie { needsConfirmation: true } si Supabase demande de confirmer l'e-mail
export async function signUp(email, password, shopName) {
  const data = check(await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: { data: { shop_name: shopName.trim() } },
  }))
  // Supabase renvoie un utilisateur sans identités quand l'e-mail est déjà utilisé
  if (data.user && data.user.identities?.length === 0) throw new Error('User already registered')
  return { needsConfirmation: !data.session }
}

export const signOut = () => supabase.auth.signOut()

export async function getShopName(userId) {
  const data = check(await supabase.from('profiles').select('shop_name').eq('id', userId).maybeSingle())
  return data?.shop_name || ''
}

// ---------- Clients ----------
export async function listCustomers() {
  return check(await supabase
    .from('customer_balances')
    .select('id, name, phone, balance')
    .order('balance', { ascending: false })
    .order('name'))
}

export async function addCustomer({ name, phone }) {
  return check(await supabase.from('customers').insert({ name, phone }).select('id, name, phone').single())
}

export async function updateCustomer(id, { name, phone }) {
  return check(await supabase.from('customers').update({ name, phone }).eq('id', id).select('id, name, phone').single())
}

export async function deleteCustomer(id) {
  check(await supabase.from('customers').delete().eq('id', id))
}

// ---------- Dettes et paiements ----------
export async function listTransactions(customerId) {
  return check(await supabase
    .from('transactions')
    .select('id, kind, amount, note, created_at')
    .eq('customer_id', customerId)
    .order('created_at', { ascending: false }))
}

export async function addTransaction(customerId, { kind, amount, note }) {
  check(await supabase.from('transactions').insert({ customer_id: customerId, kind, amount, note }))
}

export async function updateTransaction(id, { amount, note }) {
  check(await supabase.from('transactions').update({ amount, note }).eq('id', id).select('id').single())
}

export async function deleteTransaction(id) {
  check(await supabase.from('transactions').delete().eq('id', id))
}
