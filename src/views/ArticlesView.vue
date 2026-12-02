<template>
  <div class="container page">
    <header class="page-header">
      <h1>所思，琐思，索思</h1>
    </header>

    <div v-if="articles.length" class="article-list">
      <RouterLink
        v-for="article in articles"
        :key="article.slug"
        :to="`/articles/${article.slug}`"
        class="article-card"
      >
        <div class="article-card-main">
          <div class="article-card-info">
            <span class="article-number">No. {{ String(article.number).padStart(3, '0') }}</span>
            <time :datetime="article.date">{{ formatDate(article.date) }}</time>
          </div>
          <h2>{{ article.title }}</h2>
          <p>{{ article.summary }}</p>
        </div>

        <div class="article-card-meta">
          <span v-for="tag in article.tags" :key="tag">{{ tag }}</span>
        </div>
      </RouterLink>
    </div>

    <div v-else class="empty-state">
      暂时还没有文章。
    </div>
  </div>
</template>

<script setup lang="ts">
import { articles } from '../data/articles'

function formatDate(date: string) {
  return date.replaceAll('-', '.')
}
</script>
