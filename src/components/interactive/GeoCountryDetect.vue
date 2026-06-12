<script setup lang="ts">
/**
 * GeoCountryDetect — détection auto du pays par géolocalisation.
 *
 * Lot refonte V2 §7.1 : auto-détection au montage, APPLICATION DIRECTE sans
 * question (avant : « Êtes-vous en X ? Oui/Non »). Le pays détecté est appliqué
 * immédiatement (emit 'confirm') puis affiché discrètement (« Vous êtes en : X »).
 * Le sélecteur pays (CardChoiceCountry) reste présent en fallback : si la
 * détection échoue (refus, VPN) ou se trompe, l'utilisateur choisit/corrige là —
 * jamais de clic forcé s'il est correctement détecté.
 *
 * RGPD : la popup native du navigateur matérialise le consentement ; aucune
 * coordonnée n'est stockée (mapping lat/lon → pays en mémoire, puis oublié).
 */
import { ref, onMounted } from 'vue';
import type { Country } from '@/lib/types';
import { trackV2 } from '@/lib/tracking/track_v2';

const props = defineProps<{
  detecting: string;
  detectedTpl: string;
  unavailable: string;
  countryNames: Record<string, string>;
}>();

const emit = defineEmits<{ (e: 'confirm', country: Country): void }>();

const state = ref<'detecting' | 'detected' | 'error'>('detecting');
const detected = ref<Country | null>(null);

const BOXES: Record<Country, [number, number, number, number]> = {
  ch: [45.8, 47.8, 5.9, 10.5],
  fr: [41.3, 51.1, -5.2, 9.6],
  de: [47.2, 55.1, 5.8, 15.1],
  be: [49.5, 51.5, 2.5, 6.4],
  nl: [50.7, 53.6, 3.3, 7.2],
  it: [36.6, 47.1, 6.6, 18.6],
  es: [36.0, 43.8, -9.4, 3.4],
};

function classify(lat: number, lon: number): Country | null {
  const order: Country[] = ['ch', 'be', 'nl', 'de', 'it', 'es', 'fr'];
  for (const c of order) {
    const [laMin, laMax, loMin, loMax] = BOXES[c];
    if (lat >= laMin && lat <= laMax && lon >= loMin && lon <= loMax) return c;
  }
  return null;
}

function detect(): void {
  if (!('geolocation' in navigator)) { state.value = 'error'; return; }
  state.value = 'detecting';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const c = classify(pos.coords.latitude, pos.coords.longitude);
      if (c) {
        // §7.1 : application directe, sans question. Le sélecteur reste dispo
        // pour corriger en cas d'erreur (VPN…).
        detected.value = c;
        state.value = 'detected';
        emit('confirm', c);
        trackV2.geolocationDetected({
          country_detected: c,
          region_detected: null,
          detection_method: 'geolocation_api',
          detection_confidence: 'high',
          user_modified_after: false,
        });
      } else {
        state.value = 'error';
      }
    },
    () => { state.value = 'error'; },
    { timeout: 8000, maximumAge: 600000 },
  );
}

function detectedText(): string {
  const name = detected.value ? props.countryNames[detected.value] ?? detected.value : '';
  return props.detectedTpl.replace('{country}', name);
}

onMounted(() => {
  // Auto-détection au montage. La popup native du navigateur demande le
  // consentement — pas de bouton ni de question intermédiaire.
  detect();
});
</script>

<template>
  <div class="geo">
    <p v-if="state === 'detecting'" class="geo__msg">
      <span aria-hidden="true">📍</span> {{ detecting }}
    </p>

    <p v-else-if="state === 'detected'" class="geo__msg geo__msg--ok">
      <span aria-hidden="true">📍</span> {{ detectedText() }}
    </p>

    <p v-else-if="state === 'error'" class="geo__msg geo__msg--err">{{ unavailable }}</p>
  </div>
</template>

<style scoped>
.geo { margin-bottom: 0.5rem; }
.geo__msg {
  font-size: var(--text-sm, 0.875rem);
  color: var(--color-muted, #6b7280);
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}
.geo__msg--ok { color: var(--color-muted, #6b7280); }
.geo__msg--err { color: var(--color-amber-700, #8b5510); }
</style>
