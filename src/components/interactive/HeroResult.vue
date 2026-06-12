<script setup lang="ts">
/**
 * HeroResult — Hero compact de la page de résultats (spec §11.4-11.9 RÉÉCRITE).
 *
 * 2026-05-28 (v4) — refonte spec §11 réécrite :
 *   - Hauteur 380-440px (vs 480-540 ancienne version)
 *   - Sous-titre simplifié : "occasion X ans · [Motorisation]"
 *   - Émoji motorisation en préfixe du nom (⚡ électrique, 🌿 hybride, ⛽ thermique)
 *   - Ajout : économie mensuelle vs neuf sous le TCO ("-CHF 10/mois vs neuve")
 *   - Boutons : "Voir les détails →" (primaire) + "Modifier mes critères" (lien)
 *   - Plus de "Ajouter au garage" / "Comparer avec autre" dans le hero
 *     (déplacés dans les cards de trichotomie et en bas de page)
 *
 * Trois modes de rendu selon le strict segment matching (D-65) — conservés :
 *   1. **normal**   : user sans segment → hero classique
 *   2. **strict**   : user + match strict → badge ✓ « Respecte tous vos critères »
 *   3. **no_match** : user + pas de match strict → colonne droite remplacée par
 *                     action card honnête
 *
 * Source des données : pour rester cohérent avec la spec, le hero affiche
 * le **best_budget** de l'âge actif (= colonne centrale de la trichotomie).
 * Si l'utilisateur change d'âge dans le sélecteur, le hero suit (Phase 3 —
 * simplification de la spec §11.7 qui laisse le choix UX). Une amélioration
 * Phase 3.5 pourrait verrouiller le hero sur la recommandation principale.
 */
import { computed } from 'vue';
import type { TrichotomyOption, PowertrainGroup } from '@/lib/trichotomy';
import { powertrainToGroup } from '@/lib/trichotomy';
import type { Powertrain, Segment } from '@/lib/types';
import type { MatchLevelResult } from '@/lib/match-level';

const props = defineProps<{
  /**
   * Option véhicule actuellement affichée dans le hero (= best_budget actif).
   * Null si pas de reco disponible.
   */
  option: TrichotomyOption | null;
  /** Âge actif (correspond à option.vehicle effectiveAge). */
  age: number;
  /** Match level du véhicule actif vs bodySegs user (pour le mode strict/no_match). */
  matchLevel: MatchLevelResult | null;
  /** L'user a-t-il spécifié un segment ? Sinon mode normal (pas de badge ni warning). */
  hasUserSegment: boolean;
  /** URL de l'image bandeau (astro:assets .src). */
  bannerSrc: string;
  labels: {
    powertrains: Record<Powertrain, string>;
    ptGroupEmojis: Record<PowertrainGroup, string>;
    segments: Record<Segment, string>;
    /** « MEILLEUR BUDGET MENSUEL » (uppercase, lettrage espacé). */
    bestBudgetTag: string;
    /** « / mois ». */
    perMonth: string;
    /** « tout compris ». */
    allInclusive: string;
    /** Template économie mensuelle vs neuf. Ex « -{amount}/mois vs neuve ». */
    savePerMonthTpl: string;
    /** « Voir les détails → ». */
    seeDetails: string;
    /** « Modifier mes critères ». */
    modifyCriteria: string;
    /** Badge strict ✓ (D-65). */
    strictBadge: string;
    /** No_match D-65 — titre. Template {requestedSeg} {budget}. */
    noMatchTitleTpl: string;
    /** No_match D-65 — alternative. Template {actualSeg} {requestedSeg}. */
    noMatchAlternativeTpl: string;
    /** No_match D-65 — conseil. */
    noMatchAdvice: string;
    /** Libellés âge longs. Ex { 0: 'neuf', 2: 'occasion 2 ans', ... }. */
    ageLongLabels: Record<number, string>;
  };
  formatCurrency?: (v: number) => string;
}>();

const emit = defineEmits<{
  (e: 'see-details'): void;
  (e: 'modify-criteria'): void;
}>();

const fmt = (v: number): string =>
  props.formatCurrency ? props.formatCurrency(v) : `${Math.round(v).toLocaleString()} €`;

/** Mode de rendu (normal / strict / no_match). */
const renderMode = computed<'normal' | 'strict' | 'no_match' | 'empty'>(() => {
  if (!props.option) return 'empty';
  if (!props.hasUserSegment) return 'normal';
  if (!props.matchLevel) return 'normal';
  return props.matchLevel.level === 'strict' ? 'strict' : 'no_match';
});

/** Nom commercial complet du véhicule. */
const vehicleName = computed(() => {
  if (!props.option) return '';
  const v = props.option.vehicle as { name?: string; id?: string };
  return v.name || v.id || '';
});

/** Émoji motorisation pour préfixe nom (⚡ 🌿 ⛽). */
const ptEmoji = computed(() => {
  if (!props.option) return '';
  return props.labels.ptGroupEmojis[props.option.ptGroup] ?? '';
});

const powertrainLabel = computed(() => {
  if (!props.option) return '';
  return props.labels.powertrains[props.option.pt] ?? '';
});

/** Sous-titre : "occasion X ans · Motorisation" ou "neuf · Motorisation". */
const subtitle = computed(() => {
  const ageLabel = props.labels.ageLongLabels[props.age] ?? `${props.age} ans`;
  return `${ageLabel} · ${powertrainLabel.value}`;
});

/** Texte économie mensuelle vs neuf. Empty si pas d'économie significative. */
const savePerMonthText = computed(() => {
  if (!props.option) return '';
  const v = props.option.savedPerMonth;
  if (Math.abs(v) < 1) return '';
  const sign = v > 0 ? '−' : '+';
  return props.labels.savePerMonthTpl.replace('{amount}', `${sign}${fmt(Math.abs(v))}`);
});

/** Texte no_match. */
const noMatchTitle = computed(() => {
  if (!props.matchLevel || !props.matchLevel.requestedSeg || !props.option) return '';
  return props.labels.noMatchTitleTpl
    .replace('{requestedSeg}', props.matchLevel.requestedSeg)
    .replace('{budget}', fmt(props.option.purchaseP));
});
const noMatchAlternative = computed(() => {
  if (!props.matchLevel) return '';
  const actual = props.matchLevel.actualSeg ?? '';
  const requested = props.matchLevel.requestedSeg ?? '';
  return props.labels.noMatchAlternativeTpl
    .replace('{actualSeg}', actual)
    .replace('{requestedSeg}', requested);
});
</script>

<template>
  <section class="hr" :class="`hr--${renderMode}`">
    <!-- Bandeau full-width propre : pas d'overlay vert, pas de texte superposé
         (cible refonte bandeaux : fond cream, véhicule teal contrasté). -->
    <div class="hr__banner" aria-hidden="true">
      <div class="hr__bg" :style="{ backgroundImage: `url(${bannerSrc})` }" />
    </div>

    <!-- Contenu positionné SOUS le bandeau, sur fond cream -->
    <div class="hr__inner">
      <!-- Cas pathologique : pas de véhicule -->
      <div v-if="renderMode === 'empty'" class="hr__empty">
        <p>Aucune recommandation disponible</p>
      </div>

      <template v-else>
        <!-- Badge strict ✓ ou tag MEILLEUR BUDGET -->
        <div class="hr__top">
          <p v-if="renderMode === 'strict'" class="hr__strict-badge">
            <span aria-hidden="true">✓</span> {{ labels.strictBadge }}
          </p>
          <p class="hr__tag">{{ labels.bestBudgetTag }}</p>
        </div>

        <div class="hr__cols">
          <!-- Colonne gauche : nom + sous-titre -->
          <div class="hr__left">
            <h1 class="hr__name">
              <span v-if="ptEmoji" class="hr__name-emoji" aria-hidden="true">{{ ptEmoji }}</span>
              {{ vehicleName }}
            </h1>
            <p class="hr__subtitle">{{ subtitle }}</p>
            <p v-if="renderMode === 'no_match'" class="hr__alt-note">{{ noMatchAlternative }}</p>
          </div>

          <!-- Colonne droite : TCO XXL + CTAs, OU no_match card -->
          <div class="hr__right">
            <template v-if="renderMode !== 'no_match'">
              <p class="hr__tco">
                <span class="hr__tco-num">{{ fmt(option!.mo) }}</span>
                <span class="hr__tco-unit">{{ labels.perMonth }}</span>
              </p>
              <p class="hr__tco-legend">{{ labels.allInclusive }}</p>
              <p v-if="savePerMonthText" class="hr__save-mo">{{ savePerMonthText }}</p>

              <div class="hr__ctas">
                <button type="button" class="hr__btn hr__btn--primary" @click="emit('see-details')">
                  {{ labels.seeDetails }}
                </button>
                <button type="button" class="hr__btn hr__btn--link" @click="emit('modify-criteria')">
                  {{ labels.modifyCriteria }}
                </button>
              </div>
            </template>

            <!-- Mode no_match -->
            <div v-else class="hr__no-match">
              <p class="hr__no-match-icon" aria-hidden="true">⚠️</p>
              <p class="hr__no-match-title">{{ noMatchTitle }}</p>
              <p class="hr__no-match-advice">💡 {{ labels.noMatchAdvice }}</p>
              <div class="hr__ctas">
                <button type="button" class="hr__btn hr__btn--primary" @click="emit('modify-criteria')">
                  {{ labels.modifyCriteria }}
                </button>
                <button type="button" class="hr__btn hr__btn--link" @click="emit('see-details')">
                  {{ labels.seeDetails }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.hr {
  position: relative;
  width: 100vw;
  margin-left: 50%;
  transform: translateX(-50%);
  background: transparent;
}

/* ── Bandeau full-width : image propre, sans overlay vert ── */
.hr__banner {
  position: relative;
  width: 100%;
  height: 220px;
  background: var(--color-cream, #faf6f0);
  overflow: hidden;
}
@media (min-width: 1024px) {
  .hr__banner { height: 300px; }
}
.hr__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 60%;
  background-repeat: no-repeat;
}

/* ── Contenu SOUS le bandeau, sur fond cream ── */
.hr__inner {
  max-width: var(--container-main, 1200px);
  margin: 0 auto;
  padding: 1.75rem 1.5rem 2rem;
}
@media (min-width: 1024px) {
  .hr__inner { padding: 2.25rem 2.5rem 2.5rem; }
}

.hr__empty {
  text-align: center;
  color: var(--color-muted, #6b7280);
  font-size: var(--text-lg, 1.125rem);
}

.hr__top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
  margin-bottom: 1.25rem;
}
.hr__strict-badge {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.8rem;
  background: var(--color-teal-700, #0a5040);
  color: var(--color-cream, #faf6f0);
  border-radius: 999px;
  font-size: var(--text-sm, 0.875rem);
  font-weight: 600;
  letter-spacing: 0.02em;
}
.hr__tag {
  margin: 0;
  font-family: var(--font-display, serif);
  font-size: var(--text-sm, 0.875rem);
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-teal-700, #0a5040);
}

.hr__cols {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
@media (min-width: 1024px) {
  .hr__cols {
    flex-direction: row;
    align-items: center;
    gap: 3rem;
  }
  .hr__left { flex: 0 0 55%; }
  .hr__right { flex: 1; }
}

.hr__name {
  margin: 0 0 0.5rem;
  font-family: var(--font-display, serif);
  font-size: clamp(1.8rem, 4.5vw, 2.85rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-ink, #1a1a1a);
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.hr__name-emoji { font-size: 0.75em; flex-shrink: 0; }

.hr__subtitle {
  margin: 0;
  font-size: var(--text-lg, 1.125rem);
  color: var(--color-muted, #6b7280);
  font-weight: 500;
}

.hr__alt-note {
  margin: 0.85rem 0 0;
  padding: 0.5rem 0.85rem;
  background: rgba(15, 76, 74, 0.06);
  border-left: 3px solid var(--color-teal-700, #0a5040);
  border-radius: var(--radius-md, 0.5rem);
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-ink, #1a1a1a);
  font-style: italic;
  width: fit-content;
  max-width: 100%;
}

.hr__tco {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.hr__tco-num {
  font-family: var(--font-display, serif);
  font-size: clamp(2.75rem, 7.5vw, 4rem);
  font-weight: 600;
  line-height: 1;
  color: var(--color-teal-700, #0a5040);
  font-variant-numeric: tabular-nums;
}
.hr__tco-unit {
  font-size: var(--text-lg, 1.25rem);
  font-weight: 500;
  color: var(--color-muted, #6b7280);
}
.hr__tco-legend {
  margin: 0.2rem 0 0.4rem;
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  font-style: italic;
}
.hr__save-mo {
  margin: 0 0 1.25rem;
  font-size: var(--text-sm, 0.95rem);
  color: var(--color-teal-700, #0a5040);
  font-weight: 500;
}

.hr__no-match {
  background: #fff;
  border: 1px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  padding: 1.25rem 1.1rem;
}
.hr__no-match-icon { margin: 0 0 0.5rem; font-size: 2rem; line-height: 1; }
.hr__no-match-title {
  margin: 0 0 0.85rem;
  font-family: var(--font-display, serif);
  font-size: clamp(1.05rem, 1.8vw, 1.3rem);
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  line-height: 1.35;
}
.hr__no-match-advice {
  margin: 0 0 1.1rem;
  font-size: var(--text-sm, 0.95rem);
  color: var(--color-muted, #6b7280);
  line-height: 1.5;
}

.hr__ctas {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  align-items: flex-start;
}
@media (min-width: 480px) {
  .hr__ctas { flex-direction: row; flex-wrap: wrap; align-items: center; }
}

.hr__btn {
  min-height: 46px;
  padding: 0.75rem 1.4rem;
  font-size: var(--text-base, 1rem);
  font-weight: 600;
  border-radius: var(--radius-lg, 0.75rem);
  border: 1.5px solid transparent;
  cursor: pointer;
  transition: background-color 0.15s ease, box-shadow 0.15s ease;
  font-family: inherit;
}
.hr__btn:focus-visible {
  outline: 2px solid var(--color-teal-700, #0a5040);
  outline-offset: 2px;
}
.hr__btn--primary {
  background: var(--color-teal-700, #0a5040);
  color: var(--color-cream, #faf6f0);
  box-shadow: 0 2px 12px rgba(15, 76, 74, 0.18);
}
.hr__btn--primary:hover {
  background: var(--color-teal-800, #084034);
  box-shadow: 0 4px 18px rgba(15, 76, 74, 0.28);
}
.hr__btn--link {
  background: transparent;
  color: var(--color-teal-700, #0a5040);
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-color: rgba(15, 76, 74, 0.4);
  padding: 0.75rem 0.5rem;
  border: 0;
  min-height: 42px;
}
.hr__btn--link:hover {
  text-decoration-color: var(--color-teal-700, #0a5040);
}
</style>
