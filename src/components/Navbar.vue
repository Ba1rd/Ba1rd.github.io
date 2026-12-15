<template>
  <header class="navbar">
    <div class="container navbar-inner">
      <RouterLink to="/" class="brand">
        <img src="/favicon.svg?v=4" width="38" height="38" alt="" />
        {{ profile.name }}
      </RouterLink>

      <nav class="nav-links" aria-label="主导航">
        <RouterLink to="/" class="nav-link">首页</RouterLink>
        <RouterLink
          to="/articles"
          class="nav-link"
          :class="{ 'router-link-active': $route.name === 'article' }"
        >我的文章</RouterLink>
      </nav>

      <button class="theme-toggle" type="button" :aria-label="themeLabel" :title="themeLabel" @click="toggleTheme">
        <svg viewBox="0 0 24 24" class="icon" aria-hidden="true">
          <g v-if="isDark">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </g>
          <path v-else d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
        </svg>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { profile } from '../data/profile'

const isDark = ref(document.documentElement.dataset.theme === 'dark')
const themeLabel = computed(() => isDark.value ? '切换至浅色模式' : '切换至深色模式')

function toggleTheme() {
  isDark.value = !isDark.value
  const theme = isDark.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Keep the theme usable when the browser blocks local storage.
  }
}
</script>
