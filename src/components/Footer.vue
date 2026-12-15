<template>
  <footer class="footer">
    <div class="container footer-inner">
      <span>© 2026 {{ english ? profile.englishName : profile.name }}</span>

      <RouterLink
        v-if="latestArticle"
        :to="`/articles/${latestArticle.slug}`"
        class="latest-article"
      >
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
        </svg>
        <span>{{ english ? 'Latest article' : '最新文章' }}</span>
        <bdi lang="zh-CN">{{ latestArticle.title }}</bdi>
      </RouterLink>
      <span>Framework v{{ frameworkVersion }}</span>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { profile } from '../data/profile'
import { articles } from '../data/articles'
import { useEnglishHome } from '../homeLanguage'

const english = useEnglishHome()
const frameworkVersion = '1.4'
const latestArticle = articles[0]
</script>
