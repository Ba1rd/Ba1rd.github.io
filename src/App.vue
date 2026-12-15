<template>
  <div class="site-shell">
    <a class="skip-link" href="#main">跳至正文</a>
    <Navbar />
    <main id="main" class="site-main" tabindex="-1">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
</script>
