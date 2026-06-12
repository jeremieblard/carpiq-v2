<script setup lang="ts">
/**
 * AuthModal.vue — modale connexion / compte (port de la modale V1).
 *
 * Deux états selon $user :
 *   - déconnecté → Google + magic link (email)
 *   - connecté   → infos compte + déconnexion
 *
 * Visibilité pilotée par $authModalOpen (ouvert depuis le header). Monté une
 * fois au niveau du layout pour être dispo sur toutes les pages.
 */
import { ref, computed, onMounted } from 'vue';
import { useStore } from '@nanostores/vue';
import {
  $user,
  $authModalOpen,
  closeAuthModal,
  signInMagicLink,
  signInGoogle,
  signOut,
  initAuth,
} from '@/stores/auth';

const props = defineProps<{ lang: string }>();

const user = useStore($user);
const open = useStore($authModalOpen);
const fr = computed(() => props.lang === 'fr');
const t = (frTxt: string, enTxt: string): string => (fr.value ? frTxt : enTxt);

const email = ref('');
const sending = ref(false);
const feedback = ref<{ type: 'success' | 'error'; msg: string } | null>(null);

onMounted(() => {
  // Sécurité : si le header n'a pas encore initialisé l'auth, on le fait ici.
  initAuth();
});

async function onMagicLink(): Promise<void> {
  const e = email.value.trim();
  if (!e) return;
  sending.value = true;
  feedback.value = null;
  try {
    await signInMagicLink(e);
    feedback.value = {
      type: 'success',
      msg: t('Lien envoyé ! Vérifiez votre boîte mail.', 'Link sent! Check your inbox.'),
    };
  } catch (err) {
    feedback.value = {
      type: 'error',
      msg: (err as Error).message || t('Une erreur est survenue, réessayez.', 'Something went wrong, please retry.'),
    };
  } finally {
    sending.value = false;
  }
}

async function onGoogle(): Promise<void> {
  feedback.value = null;
  try {
    await signInGoogle();
  } catch (err) {
    feedback.value = {
      type: 'error',
      msg: (err as Error).message || t('Erreur Google (provider non configuré ?).', 'Google error (provider not configured?).'),
    };
  }
}

async function onSignOut(): Promise<void> {
  await signOut();
  closeAuthModal();
}

const initial = computed(() => (user.value?.email?.[0] ?? '?').toUpperCase());
const memberSince = computed(() => {
  const c = user.value?.created_at;
  if (!c) return '';
  try {
    return new Date(c).toLocaleDateString(fr.value ? 'fr-CH' : 'en-GB', { year: 'numeric', month: 'long' });
  } catch {
    return '';
  }
});

function onClose(): void {
  feedback.value = null;
  closeAuthModal();
}
</script>

<template>
  <Transition name="am-fade">
    <div v-if="open" class="am" @click.self="onClose" @keydown.esc="onClose" tabindex="-1">
      <div class="am__card" role="dialog" aria-modal="true">
        <button class="am__close" type="button" @click="onClose" aria-label="Fermer">&times;</button>

        <!-- CONNECTÉ -->
        <template v-if="user">
          <h2 class="am__title">{{ t('Mon compte', 'My account') }}</h2>
          <p class="am__sub">
            {{ t('Votre garage est synchronisé sur tous vos appareils.', 'Your garage is synced across all your devices.') }}
          </p>
          <div class="am__user">
            <div class="am__avatar" aria-hidden="true">{{ initial }}</div>
            <div class="am__user-info">
              <div class="am__email">{{ user.email }}</div>
              <div v-if="memberSince" class="am__since">{{ t('Membre depuis', 'Member since') }} {{ memberSince }}</div>
            </div>
          </div>
          <button class="am__signout" type="button" @click="onSignOut">
            {{ t('Se déconnecter', 'Sign out') }}
          </button>
          <p class="am__foot">
            {{ t('Vos données restent privées et ne sont jamais partagées.', 'Your data stays private and is never shared.') }}
          </p>
        </template>

        <!-- DÉCONNECTÉ -->
        <template v-else>
          <h2 class="am__title">{{ t('Connexion', 'Sign in') }}</h2>
          <p class="am__sub">
            {{ t('Synchronisez votre garage sur tous vos appareils. Aucun mot de passe à retenir.', 'Sync your garage across all your devices. No password to remember.') }}
          </p>

          <button class="am__google" type="button" @click="onGoogle">
            <svg class="am__google-icon" viewBox="0 0 18 18" aria-hidden="true">
              <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"/>
              <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"/>
              <path fill="#FBBC05" d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33z"/>
              <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.46 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"/>
            </svg>
            <span>{{ t('Continuer avec Google', 'Continue with Google') }}</span>
          </button>

          <div class="am__divider"><span>{{ t('ou', 'or') }}</span></div>

          <form class="am__form" @submit.prevent="onMagicLink">
            <input
              v-model="email"
              type="email"
              class="am__input"
              :placeholder="t('votre.email@example.com', 'your.email@example.com')"
              required
              autocomplete="email"
            />
            <button type="submit" class="am__magic" :disabled="sending">
              {{ sending ? t('Envoi…', 'Sending…') : t('Recevoir un lien de connexion', 'Receive a login link') }}
            </button>
          </form>

          <div v-if="feedback" class="am__feedback" :class="`am__feedback--${feedback.type}`">
            {{ feedback.msg }}
          </div>

          <p class="am__foot">
            {{ t('En vous connectant, vous acceptez notre', 'By signing in, you accept our') }}
            <a :href="`/${props.lang}/confidentialite`">{{ t('politique de confidentialité', 'privacy policy') }}</a>.
            {{ t('Aucune publicité, aucune revente.', 'No ads, no data resale.') }}
          </p>
        </template>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.am {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(15, 23, 30, 0.55);
  backdrop-filter: blur(2px);
}
.am__card {
  position: relative;
  width: 100%;
  max-width: 400px;
  background: var(--color-card, #fff);
  border-radius: var(--radius-xl, 1rem);
  padding: 2rem 1.75rem 1.5rem;
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.22);
}
.am__close {
  position: absolute;
  top: 0.75rem;
  right: 0.85rem;
  background: none;
  border: none;
  font-size: 1.6rem;
  line-height: 1;
  color: var(--color-muted, #6b7280);
  cursor: pointer;
}
.am__close:hover { color: var(--color-ink, #1a1a1a); }
.am__title {
  margin: 0 0 0.4rem;
  font-family: var(--font-display, serif);
  font-size: 1.5rem;
  color: var(--color-ink, #1a1a1a);
}
.am__sub {
  margin: 0 0 1.25rem;
  font-size: var(--text-sm, 0.9rem);
  color: var(--color-muted, #6b7280);
  line-height: 1.45;
}
.am__google {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.7rem 1rem;
  background: #fff;
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-ink, #1a1a1a);
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.am__google:hover { border-color: var(--color-teal-400, #3a9b80); background: #fafafa; }
.am__google-icon { width: 18px; height: 18px; flex-shrink: 0; }
.am__divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 1.1rem 0;
  color: var(--color-muted, #9ca3af);
  font-size: 0.8rem;
}
.am__divider::before,
.am__divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--color-border, #e5e7eb);
}
.am__divider span { padding: 0 0.75rem; }
.am__form { display: flex; flex-direction: column; gap: 0.6rem; }
.am__input {
  width: 100%;
  padding: 0.7rem 0.85rem;
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  font-family: inherit;
  font-size: 0.95rem;
  color: var(--color-ink, #1a1a1a);
}
.am__input:focus {
  outline: none;
  border-color: var(--color-teal-500, #0f6e56);
}
.am__magic {
  width: 100%;
  padding: 0.7rem 1rem;
  background: var(--color-teal-600, #0d6650);
  color: #fff;
  border: none;
  border-radius: var(--radius-lg, 0.75rem);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.am__magic:hover:not(:disabled) { background: var(--color-teal-700, #0a5040); }
.am__magic:disabled { opacity: 0.6; cursor: default; }
.am__feedback {
  margin-top: 0.85rem;
  padding: 0.6rem 0.8rem;
  border-radius: var(--radius-md, 0.5rem);
  font-size: 0.85rem;
  line-height: 1.4;
}
.am__feedback--success {
  background: var(--color-teal-50, #e6f2ee);
  color: var(--color-teal-700, #0a5040);
}
.am__feedback--error {
  background: #fdecec;
  color: #b3261e;
}
.am__foot {
  margin: 1.1rem 0 0;
  font-size: 0.72rem;
  color: var(--color-muted, #9ca3af);
  line-height: 1.5;
  text-align: center;
}
.am__foot a { color: inherit; text-decoration: underline; }
/* compte */
.am__user {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem;
  background: var(--color-bg-subtle, #fafafa);
  border-radius: var(--radius-lg, 0.75rem);
  margin-bottom: 1.1rem;
}
.am__avatar {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--color-teal-600, #0d6650);
  color: #fff;
  font-weight: 700;
  font-size: 1.1rem;
}
.am__email { font-weight: 600; color: var(--color-ink, #1a1a1a); word-break: break-all; }
.am__since { font-size: 0.72rem; color: var(--color-muted, #9ca3af); margin-top: 2px; }
.am__signout {
  width: 100%;
  padding: 0.7rem 1rem;
  background: transparent;
  color: var(--color-ink, #1a1a1a);
  border: 1.5px solid var(--color-border, #e5e7eb);
  border-radius: var(--radius-lg, 0.75rem);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease;
}
.am__signout:hover { border-color: var(--color-ink, #1a1a1a); }

.am-fade-enter-active,
.am-fade-leave-active { transition: opacity 0.18s ease; }
.am-fade-enter-from,
.am-fade-leave-to { opacity: 0; }
</style>
