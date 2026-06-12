<script setup lang="ts">
/**
 * AuthButton.vue — bouton « Connexion » du header.
 *
 * Déconnecté → bouton texte « Connexion » (localisé 6 langues).
 * Connecté   → pastille avatar (initiale de l'email).
 * Dans les deux cas, ouvre la modale ($authModalOpen).
 *
 * C'est cet îlot qui déclenche initAuth() au montage (résout la session
 * courante au chargement de n'importe quelle page portant le header).
 */
import { computed, onMounted } from 'vue';
import { useStore } from '@nanostores/vue';
import { $user, openAuthModal, initAuth } from '@/stores/auth';
import { initGarageSync } from '@/stores/garage-sync';

const props = defineProps<{ lang: string }>();
const user = useStore($user);

onMounted(() => { initAuth(); initGarageSync(); });

const LABEL: Record<string, string> = {
  fr: 'Connexion',
  en: 'Sign in',
  de: 'Anmelden',
  nl: 'Inloggen',
  es: 'Iniciar sesión',
  it: 'Accedi',
};
const label = computed(() => LABEL[props.lang] ?? LABEL.en);
const initial = computed(() => (user.value?.email?.[0] ?? '?').toUpperCase());
</script>

<template>
  <button
    type="button"
    @click="openAuthModal()"
    class="inline-flex items-center justify-center h-10 rounded-lg text-sm font-medium
           focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
    :class="user
      ? 'w-10 bg-teal-600 text-white hover:bg-teal-700'
      : 'px-3 text-gray-900 border border-gray-200 hover:bg-gray-100'"
    :aria-label="user ? (user.email ?? 'Compte') : label"
  >
    <span v-if="user" class="font-semibold">{{ initial }}</span>
    <span v-else>{{ label }}</span>
  </button>
</template>
