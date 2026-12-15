<template>
  <div class="container home">
    <div class="overview">
      <section id="about" class="intro" aria-labelledby="intro-label">
        <p id="intro-label" class="intro-label">{{ english ? 'About Me' : '关于我' }}</p>
        <h1>{{ english ? profile.bio[1] : profile.bio[0] }}</h1>
        <p class="intro-line" lang="en">{{ english ? profile.englishName : profile.bio[1] }}</p>
        <div class="contact-links">
          <a
            v-for="link in profile.links"
            :key="link.label"
            :href="link.url"
            :title="link.address"
            :aria-description="link.address"
            :target="link.url.startsWith('https:') ? '_blank' : undefined"
            rel="noreferrer"
          >
            <svg v-if="link.label === 'GitHub'" class="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 22v-3.5c-4.5 1.5-4.5-2.5-6.5-3M15 22v-3.7c0-1-.3-1.7-.9-2.3 3.1-.4 6.9-1.5 6.9-7 0-1.5-.5-2.7-1.5-3.7.3-1 .3-2.1-.2-3.3-1.3 0-2.9.8-4 1.6a15 15 0 0 0-6.6 0C7.6 2.8 6 2 4.7 2c-.5 1.2-.5 2.3-.2 3.3C3.5 6.3 3 7.5 3 9c0 5.5 3.8 6.6 6.9 7-.6.6-.9 1.3-.9 2.5" />
            </svg>
            <svg v-else-if="link.address" class="icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="4.5" width="20" height="15" rx="2" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            {{ profileLabel(link.label, english) }}
          </a>
        </div>
      </section>

      <div class="details">
        <SectionBlock id="education" :title="english ? 'Education' : '教育经历'">
          <ul class="timeline">
            <li v-for="item in profile.education" :key="`${item.school}-${item.period}`">
              <div>
                <strong>{{ profileLabel(item.school, english) }}</strong>
                <span>{{ profileLabel(item.department, english) }}</span>
              </div>
              <span class="period">{{ english ? item.period : item.period.replace('Present', '至今') }}</span>
            </li>
          </ul>
        </SectionBlock>

        <SectionBlock id="research" :title="english ? 'Research Interests' : '研究兴趣'">
          <ul class="interests">
            <li v-for="interest in profile.interests" :key="interest">
              {{ profileLabel(interest, english) }}
            </li>
          </ul>
        </SectionBlock>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { profile } from '../data/profile'
import { profileLabel, useEnglishHome } from '../homeLanguage'
import SectionBlock from '../components/SectionBlock.vue'

const english = useEnglishHome()
</script>

<style scoped>
.home {
  flex: 1 0 auto;
  display: grid;
  align-items: center;
}

.overview {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 6%;
  padding-block: clamp(60px, 6vw, 96px);
}

.intro {
  font-family: var(--serif);
}

.intro-label {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 19px;
  font-size: 19px;
  color: var(--link);
}

.intro-label::before {
  content: "";
  width: 34px;
  height: 2px;
  background: var(--accent);
}

h1 {
  margin: 0;
  font-size: clamp(46px, 5.4vw, 68px);
  font-weight: 600;
  line-height: 1.35;
  color: var(--heading);
}

.intro-line {
  margin: 6px 0 0;
  font-size: clamp(34px, 3.6vw, 48px);
  line-height: 1.3;
  color: var(--link);
  font-style: italic;
}

.contact-links, .contact-links a {
  display: flex;
  align-items: center;
}

.contact-links {
  margin-top: 30px;
  flex-wrap: wrap;
  gap: 4px 26px;
  font: 500 16px/1.5 "Segoe UI", system-ui, sans-serif;
}

.contact-links a {
  gap: 9px;
  min-height: 42px;
}

.contact-links a:hover {
  color: var(--link);
  text-decoration: underline;
  text-underline-offset: 5px;
}

.details {
  display: grid;
  gap: 34px;
}

.home :deep(h2) {
  margin: 0;
  color: var(--heading);
  font: 500 29px/1.3 var(--serif);
}

.home :deep(h2:lang(zh)) {
  font-weight: 600;
  font-size: 26px;
}

.timeline, .interests {
  margin: 18px 0 0;
  list-style: none;
  padding: 0;
}

.timeline li {
  position: relative;
  padding-left: 24px;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.timeline li:not(:last-child) {
  padding-bottom: 20px;
}

.timeline li:not(:last-child)::after {
  content: "";
  position: absolute;
  top: 19px;
  left: 4px;
  height: calc(100% - 9px);
  border-left: 1px solid var(--line);
}

.timeline li::before {
  content: "";
  position: absolute;
  top: 10px;
  left: 0;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 2px solid var(--link);
  background: var(--paper);
}

.timeline li:first-child::before {
  border-color: var(--accent);
  background: var(--accent);
}

.timeline strong {
  font-size: 17px;
  font-weight: 600;
  color: var(--heading);
}

.timeline span {
  display: block;
  color: var(--muted);
  font-size: 14px;
}

.period {
  flex: none;
  font-variant-numeric: tabular-nums;
}

.interests {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.interests li {
  font-size: 15px;
  padding: 5px 13px;
  color: var(--link);
  background: var(--soft);
  border-radius: 5px;
}

@media (max-width: 880px) {
  .overview {
    grid-template-columns: 1fr;
    padding-block: 44px;
    gap: 42px;
  }

  h1 {
    font-size: clamp(36px, 10.6vw, 58px);
  }

  .intro-label {
    font-size: 17px;
    margin-bottom: 12px;
  }

  .contact-links {
    margin-top: 16px;
    column-gap: clamp(12px, 5vw, 26px);
    font-size: 15px;
  }

  .contact-links a {
    gap: 7px;
  }

  .home :deep(h2), .home :deep(h2:lang(zh)) {
    font-size: 23px;
  }

  .timeline, .interests {
    margin-top: 14px;
  }
}

@media (max-width: 380px) {
  .timeline li {
    flex-direction: column;
    gap: 0;
  }
}

@media (max-width: 570px), (min-width: 881px) and (max-width: 1030px) {
  .timeline:lang(en) li {
    flex-direction: column;
    gap: 0;
  }
}
</style>
