import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const configOk = Boolean(url && key)

// Clé publique uniquement : la sécurité est assurée par la RLS côté base.
export const supabase = configOk ? createClient(url, key) : null
