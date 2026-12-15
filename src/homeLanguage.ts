import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const preference = ref('zh-CN')
try {
  if (localStorage.getItem('home-language') === 'en') preference.value = 'en'
} catch {
  // Use the default language if storage is unavailable.
}

export function useEnglishHome() {
  const route = useRoute()
  return computed(() => route.name === 'home' && preference.value === 'en')
}

export function toggleHomeLanguage() {
  preference.value = preference.value === 'en' ? 'zh-CN' : 'en'
  try {
    localStorage.setItem('home-language', preference.value)
  } catch {
    // The in-memory preference still works across routes.
  }
}

// Only translate known profile strings. A new item falls back to the author's text.
const en: Record<string, string> = {
  '中央民族大学': 'Minzu University of China',
  '信息工程学院 · 软件工程': 'School of Information Engineering · Software Engineering',
  '江苏省邗江中学': 'Hanjiang High School of Jiangsu Province',
  '高中': 'High School',
}

const zh: Record<string, string> = {
  'Artificial Intelligence': '人工智能',
  'Agent': '智能体',
  'Skill Self Evolution': 'Skill 自进化',
  '163 Mail': '163 邮箱',
}

export function profileLabel(source: string, english: boolean) {
  return (english ? en : zh)[source] ?? source
}
