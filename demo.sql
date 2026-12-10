-- ============================================================
-- Données de démo (facultatif) · Carnet de crédit
-- À exécuter APRÈS schema.sql, dans Supabase > SQL Editor.
--
-- 1) Crée d'abord ton compte depuis l'application (ou dans
--    Authentication > Users) et remplace TON_EMAIL_DE_TEST ci-dessous.
-- 2) Les numéros sont fictifs : avant de tester WhatsApp, mets ton
--    propre numéro sur un client.
-- Total attendu à encaisser : 24 150 MRU.
-- ============================================================

do $$
declare
  v_owner uuid := (select id from auth.users where email = 'TON_EMAIL_DE_TEST' limit 1);
begin
  if v_owner is null then
    raise exception 'Utilisateur introuvable : vérifie l''e-mail en haut du script.';
  end if;

  -- Pour repartir de zéro, décommente ces deux lignes :
  -- delete from public.transactions where owner_id = v_owner;
  -- delete from public.customers where owner_id = v_owner;

  insert into public.customers (owner_id, name, phone) values
    (v_owner, 'Mohamed Ould Ahmed',       '22236000001'),
    (v_owner, 'Fatimetou Mint Sidi',      '22236000002'),
    (v_owner, 'Sidi Mohamed Ould Brahim', '22236000003'),
    (v_owner, 'Aminetou Mint Abdallahi',  '22236000004'),
    (v_owner, 'Cheikh Ould Mbarek',       '22236000005'),
    (v_owner, 'Mariem Mint Ely',          '22236000006'),
    (v_owner, 'Ahmed Salem Ould Mohamed', '22236000007'),
    (v_owner, 'Khadija Mint Salem',       '22236000008'),
    (v_owner, 'Zeinebou Mint Yahya',      '22236000009'),
    (v_owner, 'Brahim Ould Sidi',         '22236000010');

  insert into public.transactions (owner_id, customer_id, kind, amount, note, created_at)
  select v_owner, c.id, v.kind, v.amount, v.note, now() - make_interval(days => v.days_ago)
  from (values
    ('Mohamed Ould Ahmed',       'debt',    2500, 'Riz 25 kg',               20),
    ('Mohamed Ould Ahmed',       'debt',     800, 'Sucre',                   10),
    ('Mohamed Ould Ahmed',       'payment', 1000, 'Acompte',                  5),
    ('Fatimetou Mint Sidi',      'debt',    4200, 'Huile et lait en poudre', 25),
    ('Fatimetou Mint Sidi',      'payment', 2000, 'Paiement partiel',         9),
    ('Sidi Mohamed Ould Brahim', 'debt',    1500, 'Thé et sucre',            14),
    ('Sidi Mohamed Ould Brahim', 'payment', 1500, 'Solde',                    3),
    ('Aminetou Mint Abdallahi',  'debt',    6800, 'Courses du mois',         30),
    ('Aminetou Mint Abdallahi',  'debt',    1200, 'Gaz',                      7),
    ('Aminetou Mint Abdallahi',  'payment', 3000, 'Acompte',                 15),
    ('Cheikh Ould Mbarek',       'debt',     900, 'Pain et lait',             4),
    ('Mariem Mint Ely',          'debt',    3300, 'Riz et huile',            18),
    ('Mariem Mint Ely',          'payment', 1300, 'Paiement partiel',         6),
    ('Ahmed Salem Ould Mohamed', 'debt',   10000, 'Provisions et matériel',  40),
    ('Ahmed Salem Ould Mohamed', 'payment', 4000, 'Acompte',                 22),
    ('Ahmed Salem Ould Mohamed', 'payment', 2000, 'Acompte',                  8),
    ('Khadija Mint Salem',       'debt',     750, 'Légumes',                  2),
    ('Zeinebou Mint Yahya',      'debt',    2100, 'Provisions',              11),
    ('Zeinebou Mint Yahya',      'payment', 2100, 'Solde',                    1),
    ('Brahim Ould Sidi',         'debt',    5400, 'Courses',                 35),
    ('Brahim Ould Sidi',         'debt',    1600, 'Charbon',                 10)
  ) as v(name, kind, amount, note, days_ago)
  join public.customers c on c.name = v.name and c.owner_id = v_owner;
end $$;

-- Vérification :
-- select name, balance from public.customer_balances order by balance desc;
-- select sum(balance) from public.customer_balances;   -- 24150
