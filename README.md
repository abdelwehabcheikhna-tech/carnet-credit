# Carnet de crédit · version Supabase

Application pour les petites boutiques : noter les achats à crédit (dettes) et les remboursements (paiements) de chaque client, voir qui doit combien, et relancer sur WhatsApp. Interface en **français et en arabe**, pensée d'abord pour le téléphone.

Les données et les comptes sont stockés dans **Supabase**. Chaque boutique ne voit que ses propres clients (Row Level Security).

## Mise en route

### 1. Créer la base
1. Ouvre ton projet sur [supabase.com](https://supabase.com) (ou crée-en un).
2. **SQL Editor** › nouveau script › colle tout le contenu de `schema.sql` › **Run**.
3. Pour tester plus vite, tu peux désactiver la confirmation par e-mail : **Authentication › Sign In / Providers › Email › Confirm email**. Sinon chaque nouveau compte doit cliquer sur le lien reçu par e-mail avant de se connecter.

### 2. Configurer l'application
Copie `.env.example` en `.env` et remplis les deux valeurs (**Project Settings › API Keys**) :

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxx
```

Utilise uniquement la clé **publique** (`sb_publishable_…` ou `anon`), jamais `service_role`.

### 3. Lancer

```
npm install
npm run dev
```

Puis ouvre http://localhost:5173 et crée ta boutique avec l'onglet « Créer un compte ».

### 4. Données de démo (facultatif)
Après avoir créé ton compte, ouvre `demo.sql`, remplace `TON_EMAIL_DE_TEST` par ton e-mail, et exécute-le dans le SQL Editor. Il ajoute 10 clients fictifs (total à encaisser : 24 150 MRU).

## Mise en ligne (Vercel)
1. Mets le dossier sur GitHub et importe-le dans Vercel (framework : Vite).
2. Ajoute les deux variables `VITE_SUPABASE_URL` et `VITE_SUPABASE_PUBLISHABLE_KEY` dans les réglages du projet Vercel.
3. Dans Supabase, **Authentication › URL Configuration**, mets l'adresse Vercel dans **Site URL** (pour que le lien de confirmation par e-mail ramène au bon site).

## Fonctionnalités
- Inscription avec le **nom de la boutique**, affiché en haut de l'écran et dans les messages WhatsApp.
- Liste des clients avec solde, recherche, total à encaisser.
- Ajout, modification et suppression des clients, des dettes et des paiements (avec confirmation).
- Relance WhatsApp en français et en arabe, signée avec le nom de la boutique.
- Interface en français et en arabe (droite à gauche), adaptée aux écrans de 320 px et plus.

## Structure
- `schema.sql` : tables, vue des soldes, création automatique du profil, règles de sécurité.
- `demo.sql` : données de démo.
- `src/supabase.js` : client Supabase.
- `src/data.js` : toutes les lectures et écritures (clients, opérations, compte).
- `src/i18n.jsx` : textes français et arabe, formats, traduction des erreurs.
- `src/ui.jsx` : fenêtre, confirmation, notification, avatar, champ.
- `src/format.js` : numéros de téléphone et message WhatsApp.
- `src/App.jsx`, `src/Login.jsx`, `src/Home.jsx`, `src/Customer.jsx` : les écrans.
- `src/styles.css` : le design.
