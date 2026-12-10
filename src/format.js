const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })

const mru = (n) => `${nf.format(Number(n) || 0)} MRU`

// Garde uniquement les chiffres ; ajoute l'indicatif 222 pour un numéro à 8 chiffres.
export function cleanPhone(p) {
  const d = (p || '').replace(/\D/g, '')
  return d.length === 8 ? `222${d}` : d
}

// Message de relance bilingue (français puis arabe), signé avec le nom de la boutique.
export function reminderMessage(name, balance, shopName) {
  const shop = (shopName || '').trim()
  const fr = `Bonjour ${name}, petit rappel : vous devez ${mru(balance)} à ${shop || 'la boutique'}. Merci !`
  const ar = `السلام عليكم ${name}، نذكّركم بأن عليكم مبلغ ${nf.format(Number(balance) || 0)} أوقية لدى ${shop || 'الدكان'}. شكراً!`
  const header = shop ? `*${shop}*\n\n` : '' // en gras dans WhatsApp
  return `${header}${fr}\n\n${ar}`
}

export function whatsappLink(name, phone, balance, shopName) {
  const num = cleanPhone(phone)
  if (!num) return null
  return `https://wa.me/${num}?text=${encodeURIComponent(reminderMessage(name, balance, shopName))}`
}


// Affichage lisible : 22236000001 → +222 36 00 00 01
export function prettyPhone(p) {
  const d = cleanPhone(p)
  if (d.length === 11 && d.startsWith('222')) return `+222 ${d.slice(3).replace(/(\d{2})(?=\d)/g, '$1 ')}`
  return p || ''
}
