<script setup lang="ts">
import { Cookie, ShieldCheck, X } from 'lucide-vue-next'
import { Button } from '@/components/ui'
import { GA_CONSENT_EVENT, GA_CONSENT_KEY } from '@/composables/useGoogleAnalytics'

const isVisible = ref(false)

onMounted(() => {
  const consent = localStorage.getItem(GA_CONSENT_KEY)
  if (!consent) {
    setTimeout(() => {
      isVisible.value = true
    }, 900)
  }
})

function acceptAll() {
  localStorage.setItem(GA_CONSENT_KEY, 'all')
  isVisible.value = false
  window.dispatchEvent(new Event(GA_CONSENT_EVENT))
}

function acceptNecessary() {
  localStorage.setItem(GA_CONSENT_KEY, 'necessary')
  isVisible.value = false
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-500 ease-out"
    enter-from-class="translate-y-full opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-300 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-full opacity-0"
  >
    <div
      v-if="isVisible"
      class="fixed inset-x-0 bottom-0 z-[300] border-t border-border/70 bg-background/95 px-4 py-4 shadow-[0_-12px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:px-6"
      role="dialog"
      aria-label="Consentement cookies"
    >
      <div class="mx-auto flex max-w-6xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex min-w-0 items-start gap-3">
          <div class="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Cookie class="size-5" />
          </div>
          <div class="min-w-0 space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="text-sm font-black text-foreground sm:text-base">Cookies & confidentialité</h3>
              <span class="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                <ShieldCheck class="size-3" />
                RGPD
              </span>
            </div>
            <p class="max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Nous utilisons des cookies essentiels au fonctionnement du site et, avec votre accord, des cookies d’analyse pour améliorer CasaNayo.
              Consultez la
              <NuxtLink to="/privacy" class="font-semibold text-primary underline-offset-2 hover:underline">politique de confidentialité</NuxtLink>
              et la
              <NuxtLink to="/cookies" class="font-semibold text-primary underline-offset-2 hover:underline">politique cookies</NuxtLink>.
            </p>
          </div>
        </div>

        <div class="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <Button
            type="button"
            variant="outline"
            class="h-11 rounded-xl px-4 text-sm font-bold"
            @click="acceptNecessary"
          >
            Nécessaires uniquement
          </Button>
          <Button
            type="button"
            class="h-11 rounded-xl px-5 text-sm font-bold"
            @click="acceptAll"
          >
            Tout accepter
          </Button>
          <button
            type="button"
            class="absolute right-3 top-3 grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground lg:static lg:ml-1"
            aria-label="Fermer et garder les cookies nécessaires"
            @click="acceptNecessary"
          >
            <X class="size-4" />
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
