<template>
  <div class="site-shell">
    <a class="skip-link" href="#main">{{ english ? 'Skip to content' : '跳至正文' }}</a>
    <Navbar />
    <main id="main" class="site-main" tabindex="-1">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { watchEffect } from 'vue'
import { useEnglishHome } from './homeLanguage'
import { profile } from './data/profile'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

const english = useEnglishHome()
watchEffect(() => {
  document.documentElement.lang = english.value ? 'en' : 'zh-CN'
  document.title = `${english.value ? profile.englishName : profile.name} · Personal Website`
})
</script>
