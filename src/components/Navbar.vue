<template>
  <header class="navbar">
    <div class="container navbar-inner">
      <RouterLink to="/" class="brand" :aria-label="name">
        <span v-if="english" class="full-name">{{ name }}</span>
        <span :class="{ 'compact-name': english }" lang="zh-CN">{{ profile.name }}</span>
      </RouterLink>

      <nav class="nav-links" :aria-label="english ? 'Main navigation' : '主导航'">
        <RouterLink to="/" class="nav-link">{{ english ? 'Home' : '首页' }}</RouterLink>
        <RouterLink
          to="/articles"
          class="nav-link"
          :class="{ 'router-link-active': $route.name === 'article' }"
        >{{ english ? 'Articles' : '我的文章' }}</RouterLink>
      </nav>

      <div class="preferences">
        <button class="theme-toggle" type="button" :aria-label="themeLabel" :title="themeLabel" @click="toggleTheme">
          <svg viewBox="0 0 24 24" class="icon" aria-hidden="true">
            <g v-if="isDark">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </g>
            <path v-else d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
          </svg>
        </button>
        <button
          class="language-toggle"
          type="button"
          :disabled="!onHome"
          :lang="!onHome || english ? 'zh-CN' : 'en'"
          :aria-label="languageLabel"
          :title="languageLabel"
          @click="toggleHomeLanguage"
        >{{ english ? '中文' : 'EN' }}</button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { profile } from '../data/profile'
import { toggleHomeLanguage, useEnglishHome } from '../homeLanguage'

const route = useRoute()
const onHome = computed(() => route.name === 'home')
const english = useEnglishHome()
const name = computed(() => english.value ? profile.englishName : profile.name)
const languageLabel = computed(() => {
  if (!onHome.value) return '仅首页支持切换语言'
  return english.value ? '切换至中文' : 'Switch to English'
})
const isDark = ref(document.documentElement.dataset.theme === 'dark')
const themeLabel = computed(() => {
  if (english.value) return isDark.value ? 'Switch to light mode' : 'Switch to dark mode'
  return isDark.value ? '切换至浅色模式' : '切换至深色模式'
})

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
