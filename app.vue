<script setup lang="ts">
import 'vue-sonner/style.css'
import { Toaster } from 'vue-sonner'
import ScrollToTop from '@/components/ui/ScrollToTop.vue'
import CookieConsent from '@/components/ui/CookieConsent.vue'

useHead({
  link: [{ rel: 'preload', as: 'image', href: '/logoCasa.png' }],
})
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <ClientOnly>
      <Toaster
        position="top-right"
        richColors
        :toastOptions="{
          style: { zIndex: 9999 },
          duration: 4000,
        }"
      />
      <ScrollToTop />
      <CookieConsent />
    </ClientOnly>
  </div>
</template>
