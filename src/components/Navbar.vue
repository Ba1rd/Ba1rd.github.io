<template>
  <header class="navbar">
    <div class="container navbar-inner">
      <RouterLink to="/" class="brand">焦海洋</RouterLink>

      <nav class="nav-links" aria-label="Main navigation">
        <RouterLink to="/" class="nav-link">首页</RouterLink>
        <RouterLink
          to="/articles"
          class="nav-link"
          :class="{ 'router-link-active': $route.name === 'article' }"
        >我的文章</RouterLink>
      </nav>
    </div>
  </header>
</template>
