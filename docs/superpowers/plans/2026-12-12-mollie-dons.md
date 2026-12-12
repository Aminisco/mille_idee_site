# Dons par Mollie : plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** permettre de payer un don sur /don par Bancontact ou carte via Mollie, de préférence avec un lien de paiement Mollie, sans clé d'API dans le front ni dans le dépôt (public).

**Architecture:** la page /don sait déjà afficher le bloc « Par Bancontact ou carte » dès que `DONATION_CONFIG.paymentLink` est une URL https (`src/app/pages/don/don.ts:24`, `src/app/pages/don/don.html:85-91`). Option A, recommandée : un lien de paiement créé dans le tableau de bord Mollie, collé dans la config. Aucun code serveur, aucune clé. Option B (API Mollie dans une Netlify Function, clé dans les variables d'environnement Netlify) seulement si la tâche 1 montre qu'un lien ne peut pas servir à plusieurs donateurs avec un montant libre. B fera alors l'objet d'un plan à part.

**Tech Stack:** Angular 20 (standalone, prérendu), Karma/Jasmine, Netlify, Mollie (Payment Links).

**Spec:** demande d'Amin du 12/12/2026 (conversation) ; audit sécurité et RGPD de la PR #3, sous-page Notion « Audit sécurité et RGPD — PR #3 (12/12/2026) ».

## Global Constraints

- Aucune clé Mollie (`live_…`, `test_…`) dans le front, le dépôt ni un commit. Le dépôt est public.
- La description Google de /don ne mentionne Bancontact ou la carte qu'une fois un paiement test réussi (tâche 3, preuve à l'appui).
- Mollie est cité comme prestataire de paiement dans la page confidentialité (tâche 5).
- Branche `feat/mollie-donations` depuis `main` ; PR vers `main` ; push et fusion par Amin.
- Lot qui touche au paiement (AGENTS.md § Clôture) : reviewer sur un modèle autre qu'Opus 5.5, puis auditeur-securite, puis testeur-qa, avant toute fusion.
- Textes en tutoiement, sans formule creuse (AGENTS.md § Textes destinés à l'extérieur).

## Review Focus

- Un lien qui ne sert qu'une fois : le 2e donateur tombe sur « déjà payé ». Couvert par la tâche 1 (vérifié dans Mollie, puis deux paiements test à la tâche 3).
- Un montant figé, alors que le donateur choisit le sien sur le virement : couvert par la tâche 1.
- Un lien mal collé (http, espace, coquille) : le bloc disparaît sans bruit. Test de config à la tâche 2.
- Bancontact promis dans la description alors que le lien manque : test qui lie les deux, à la tâche 4.
- Retour de Mollie vers le site après paiement (URL de redirection) : vérifié à la tâche 3.

---

### Task 1: Créer le lien de paiement dans Mollie (hors code, Amin)

**Files:** aucun.

- [x] **Step 1 : créer le lien** dans le tableau de bord Mollie (Browse → Payment links → Create) : EUR, description « Don à Mille Idées asbl », pas de date d'expiration, URL de redirection `https://mille-idees.be/don`. — fait par Amin le 12/12 : description « Don à Mille Idées ASBL » (page rendue vérifiée), redirection laissée sur la page de confirmation Mollie (Ruling du journal).
- [x] **Step 2 : vérifier les trois points que la doc Mollie ne confirme pas** (non vérifié, consulté le 12/12/2026), avec une capture de chaque : — réutilisable et montant libre réglés par Amin, Bancontact et cartes activés : confirmé par Amin le 12/12 ; captures jugées inutiles par Amin (Ruling du journal).
  - le lien peut être payé plusieurs fois (« réutilisable ») ;
  - le montant est libre, ou au moins avec un minimum, et pas fixe ;
  - Bancontact et les cartes sont activés dans le profil de site Mollie (`mille-idees.be`).
- [x] **Step 3 : décision.** Si les trois sont oui, on garde l'option A et on passe à la tâche 2 avec l'URL du lien. Si l'un est non, on s'arrête : plan B à écrire (Netlify Function + `MOLLIE_API_KEY` dans les variables Netlify), à valider par Amin avant tout code. — option A gardée.

### Task 2: Brancher le lien sur /don

**Files:**
- Modify: `src/app/config/donation.ts:15` (`paymentLink`)
- Test: `src/app/config/donation.spec.ts`

**Interfaces:**
- Consumes: l'URL du lien (tâche 1).
- Produces: `DONATION_CONFIG.paymentLink` en https vers Mollie, que `Don.paymentReady` (`don.ts:24`) lit déjà.

- [x] **Step 1 : test qui échoue**, dans `donation.spec.ts` : `it('sends card and Bancontact donors to the Mollie payment link')`. Il vérifie que `new URL(DONATION_CONFIG.paymentLink).protocol === 'https:'` et que `hostname` est l'hôte exact de l'URL donnée à la tâche 1. Pas d'hôte deviné : on recopie celui de l'URL réelle. — `donation.spec.ts`, hôte `payment-links.mollie.com` et chemin exact.
- [x] **Step 2 :** `npx ng test --watch=false --browsers=ChromeHeadless`. Attendu : 1 échec (`TODO_PAYMENT_LINK` n'est pas une URL). — `TOTAL: 1 FAILED, 139 SUCCESS`.
- [x] **Step 3 :** `paymentLink` reçoit l'URL de la tâche 1, et on retire le commentaire « lien Mollie ou Stripe ». — commit 6762d08.
- [x] **Step 4 :** suite entière verte. Falsification : une lettre de l'hôte changée fait rougir le test, puis on remet la bonne valeur. — 140/140 ; mutant `mollie.co` : 1 FAILED.
- [x] **Step 5 :** `CONTEXT=production npm run build`, puis `grep -c "Payer par Bancontact ou carte" dist/mille-idees-site/browser/don.html`. Attendu : 1. — 1, et lien présent 1 fois.
- [x] **Step 6 : commit** `feat(donation): link card and Bancontact donations to Mollie`. — 6762d08.

### Task 3: Paiements test (hors code, Amin)

**Files:** aucun.

- [x] **Step 1 :** sur l'aperçu Netlify de la PR, deux dons de 1 € par le bouton « Payer par Bancontact ou carte » : un en Bancontact, un par carte. — fait par Amin le 12/12 sur deploy-preview-7, montant minimum.
- [x] **Step 2 :** preuves : les deux paiements visibles dans le tableau de bord Mollie (capture), retour sur /don après paiement, montant libre saisi par le donateur. Remboursement des 2 € au choix d'Amin. — deux paiements visibles dans Mollie (déclaration d'Amin du 12/12, capture jugée inutile) ; retour : page de confirmation Mollie, pas /don (Ruling du journal).

### Task 4: Remettre Bancontact et carte dans la description Google

**Files:**
- Modify: `src/app/app.routes.ts` (route `don`, `data.description`)
- Test: `src/app/app.routes.spec.ts:41` (le test `describes /don without card or Bancontact payment` est remplacé)

**Interfaces:**
- Consumes: `DONATION_CONFIG` (`src/app/config/donation.ts`), `isHttpsUrl` et `isPlaceholder` (`src/app/config/values.ts`).

- [x] **Step 1 : remplacer le test** par `it('mentions Bancontact in the /don description only when the payment link is set')`. La description contient « Bancontact » si et seulement si `!isPlaceholder(DONATION_CONFIG.paymentLink) && isHttpsUrl(DONATION_CONFIG.paymentLink)`. Le message de commit signale le test remplacé. — test remplacé, signalé dans le commit 218997d.
- [x] **Step 2 :** le test passe au rouge (la description ne parle plus de Bancontact, alors que le lien est posé à la tâche 2). — `TOTAL: 1 FAILED, 139 SUCCESS`.
- [x] **Step 3 : description** : « Soutiens les projets des jeunes de Bruxelles : don par virement, QR code à scanner avec ton appli bancaire, ou paiement par Bancontact et carte. » (le texte d'avant le retrait). Si la tâche 1 a montré que les cartes ne sont pas activées, on retire « et carte ». — texte posé : « don par Bancontact, carte, virement ou QR code à scanner avec ton appli bancaire » (Ruling du journal).
- [x] **Step 4 :** suite verte ; falsification : `paymentLink` remis à `TODO_PAYMENT_LINK` fait rougir le test, puis on rétablit. — 140/140 ; mutant TODO_PAYMENT_LINK : 2 FAILED (ce test et celui de la tâche 2).
- [x] **Step 5 : commit** `feat(seo): mention Bancontact on /don now that payment works`. Seulement après la preuve de la tâche 3. — 218997d, titre `feat(seo): mention Bancontact and card in the /don description`, après la déclaration d'Amin.

### Task 5: Page confidentialité (dans cette PR, décision d'Amin du 12/12)

**Files:**
- Create: `src/app/pages/confidentialite/confidentialite.ts`, `.html`, `.scss`, `.spec.ts`
- Modify: `src/app/app.routes.ts` (route `confidentialite`, titre et description), `src/app/components/footer/footer.html` (lien), `public/sitemap.xml`

- [x] **Step 1 : texte** rédigé par redacteur-seo, validé par Amin avant le code. Il couvre : — validé par Amin le 12/12.
  - le responsable : Mille Idées asbl, Rue Timmermans 78, 1190 Forest, BCE 1006.798.137, milleidees1190@gmail.com ;
  - le formulaire de contact (EmailJS) : données envoyées, destinataire, durée ;
  - les dons par virement : le site ne collecte rien, le QR est calculé dans le navigateur ;
  - les dons par Mollie : Mollie est le prestataire de paiement, la page de paiement est la sienne, avec un lien vers sa politique ;
  - l'hébergement chez Netlify ;
  - l'absence de cookie et de traceur ;
  - les droits, et la réclamation auprès de l'Autorité de protection des données.
  La commande en boutique s'ajoutera à l'ouverture de la boutique, avec `ORDER_PRIVACY_NOTICE`.
- [x] **Step 2 : tests qui échouent** : — 7 tests, `TOTAL: 7 FAILED, 132 SUCCESS`.
  - la route `/confidentialite` existe et n'est pas en `noindex` ;
  - le footer y mène ;
  - la page contient « Mollie », « Netlify », « EmailJS », « BCE 1006.798.137 » et « Autorité de protection des données » ;
  - le sitemap la contient (le test existant « aucune route noindex dans le sitemap » reste vert).
- [x] **Step 3 :** page et route, style des pages existantes (direction « Club », pas de nouveau composant visuel). — `src/app/pages/confidentialite/*`.
- [x] **Step 4 :** suite verte, chaque nouveau test falsifié une fois ; build de prod OK ; mesure de débordement à 320, 360, 390 et 1280 px. — 139/139, 8 FAILED sous mutants ; build OK ; débordement 0 à 316, 356, 386 et 1276 px.
- [x] **Step 5 : commit** `feat(legal): add the privacy page`. — 052eaed.

### Task 6: Relectures et QA

- [x] **Step 1 :** reviewer, sur un modèle autre qu'Opus 5.5 et dans un contexte neuf, relit le diff complet `main...feat/mollie-donations`. Verdict attendu : « Fusionnable ». — Sonnet, 12/12 : « Fusionnable après correctifs » (0 critique, 2 importants) ; importants traités (plan coché 017092b ; liens et texte RGPD : commit fix(legal)).
- [x] **Step 2 :** auditeur-securite (contexte neuf) : aucune clé dans le dépôt ni le bundle (`grep -rE "live_|test_[A-Za-z0-9]{20,}" src dist`), lien https, CSP inchangée (un lien vers Mollie est une navigation, pas une ressource chargée), page confidentialité conforme. — Opus, 12/12 : « OK pour la prod après correctifs » (0 critique, 6 importants), rapport dans Notion ; I1 levé par la confirmation d'Amin, I2 à I6 corrigés (commit fix(legal)), minimum Mollie à 1 € (choix d'Amin).
- [ ] **Step 3 :** testeur-qa sur l'aperçu : bouton visible et cliquable de 320 à 1440 px, ouverture de la page Mollie sans payer, retour, description, page confidentialité.

## Actions hors code (chacune cochée avec sa preuve)

- [x] Lien Mollie créé ; réutilisable, montant libre, Bancontact et cartes activés → captures (tâche 1). — confirmé par Amin le 12/12, sans capture (son choix).
- [x] Deux paiements test de 1 € → capture du tableau de bord Mollie (tâche 3). — confirmé par Amin le 12/12, sans capture (son choix).
- [ ] PR ouverte vers `main`, puis fusionnée par Amin → `gh pr view --json state` = `MERGED`.
- [ ] En prod : `curl -s https://mille-idees.be/don | grep -c "Payer par Bancontact ou carte"` = 1, et description avec Bancontact.
- [ ] Option B seulement : `MOLLIE_API_KEY` posée par Amin dans les variables Netlify (jamais dans le dépôt) → présence vérifiée, valeur masquée.
