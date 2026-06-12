# CarPIQ V2 — Annexe D : Design System et tokens

**Statut** : référence design, **extraite du code réel** (`src/styles/global.css`), non spéculative
**Date** : 28 mai 2026
**Méthode** : ce document **documente** les tokens existants définis dans le bloc
`@theme` de `global.css` (Tailwind v4). Il n'invente aucune valeur. En cas de
divergence, **`global.css` fait foi** — comme pour le SSOT catalogue et l'annexe B,
le code est la source de vérité, la documentation le reflet.

---

## 1. Couleurs

### 1.1 Teal — primaire
Gamme complète `teal-50` → `teal-900`. Primaire d'usage : **`teal-500` (#0F6E56)**.
Foncés (`teal-700/800/900`) pour fonds sombres et texte sur clair ; clairs
(`teal-50/100`) pour fonds doux et états sélectionnés.

| Token | Valeur | Usage type |
|---|---|---|
| `--color-teal-50` | #E6F2EE | fond doux, carte sélectionnée |
| `--color-teal-500` | #0F6E56 | **primaire** (boutons, accents, liens) |
| `--color-teal-700` | #0A5040 | hover bouton, fonds sombres |
| `--color-teal-900` | #053020 | hero sombre |

### 1.2 Amber — secondaire
Gamme `amber-50` → `amber-900`, secondaire **`amber-500` (#BA7517)**. Usage :
accents ponctuels, mises en avant, états d'attention (pas pour les erreurs).

### 1.3 Sémantiques
| Token | Valeur | Usage |
|---|---|---|
| `--color-ink` | #1A1A1A | texte principal |
| `--color-muted` | #6B7280 | texte secondaire |
| `--color-faint` | #9CA3AF | texte tertiaire, placeholders |
| `--color-border` | #E5E7EB | bordures |
| `--color-bg` | #FAFAF9 | fond de page |
| `--color-card` | #FFFFFF | fond de carte |
| `--color-success` | #10B981 | succès (ex. économie vs ICE) |
| `--color-warning` | #F59E0B | avertissement (ex. dept inconnu) |
| `--color-error` | #EF4444 | erreur |

---

## 2. Typographie

| Rôle | Token | Police |
|---|---|---|
| Titres | `--font-display` | **Playfair Display**, Georgia, serif |
| Corps | `--font-body` | **DM Sans**, system-ui, sans-serif |
| Mono | `--font-mono` | JetBrains Mono, SF Mono, monospace |

**Règle** : tous les `h1`–`h6` sont en `--font-display` (appliqué globalement dans
`global.css`). Le corps et les libellés d'interface sont en `--font-body`.

Échelle (mobile-first) : `--text-xs` 0.75rem → `--text-6xl` 3.75rem. Line-heights :
`--leading-tight` 1.15 (titres) à `--leading-relaxed` 1.625 (paragraphes).

---

## 3. Espacement, rayons, ombres

**Espacement** : base `--spacing: 0.25rem` (échelle Tailwind standard, multiples de 4px).

**Rayons** : `--radius-sm` 0.375rem → `--radius-2xl` 1.25rem, `--radius-full` pour
les pastilles. Cartes : `lg`/`xl`. Boutons : `md`/`lg`. Pastilles d'étape : `full`.

**Ombres** : `--shadow-sm` → `--shadow-xl`. Cartes au repos : `sm`/`md` ; survol/
sélection : `md`/`lg`.

---

## 4. Animations

Easings : `--ease-out-quad`, `--ease-in-out-quad`. Durées : `--duration-fast`
150ms (micro-interactions), `--duration-normal` 250ms (transitions standard),
`--duration-slow` 400ms (entrées de section).

---

## 5. Application aux composants du parcours (passe design)

Les composants interactifs du parcours (SliderBudget, CardChoice*, ProgressBar,
StepNav, HeroResult, ResultCard, InputDept) **doivent référencer ces tokens**, pas
des valeurs en dur. Comme ce sont des tokens Tailwind v4 (`@theme`), deux voies
équivalentes : classes utilitaires générées (`text-teal-500`, `rounded-xl`,
`shadow-md`) ou variables CSS (`var(--color-teal-500)`).

**Mapping accent → token** (corrige les valeurs approximatives initiales) :
- Accent primaire : `--color-teal-500` (#0F6E56), hover `--color-teal-700`
- Carte sélectionnée : fond `--color-teal-50`, bordure `--color-teal-500`
- Texte : `--color-ink` ; secondaire `--color-muted` ; tertiaire `--color-faint`
- Bordures : `--color-border` ; fonds : page `--color-bg`, carte `--color-card`
- Titres de classe/section : `--font-display`
- Économie vs ICE : `--color-success` ; surcoût : `--color-warning`/`error`
- Cartes : `--radius-xl` + `--shadow-sm` (repos) / `--shadow-md` (hover)

**Illustrations** (assets `illustrations/`) :
- `funnel/step-budget` → Classe 1 ; `funnel/step-mileage-usage` → Classe 2 ;
  `funnel/step-body-type` → Classe 3 ; `funnel/guide-step-4-values` → Classe 4
- `guide-me/archetypes/*` (elegant, épuré, familial, moderne, robuste, sportif)
  → illustrations des 6 priorités `pref`
- `results/results-banner` + `guide-me/guide-result-revelation` → page résultats
- Chaque asset a une variante `-mobile` (servir via `<picture>` ou `astro:assets`
  selon le breakpoint — dual desktop/mobile)

---

## 6. Principe de gouvernance

Ce document **reflète** `global.css`. Toute évolution des tokens se fait dans
`global.css` (source unique), puis cette annexe est mise à jour. Ne jamais
introduire de valeur de couleur/typo/espacement en dur dans un composant : passer
par un token. Cela garantit la cohérence entre la page d'accueil (premium, validée)
et les pages de parcours.
