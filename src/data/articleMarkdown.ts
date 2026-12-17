import { Marked, type Tokens } from 'marked'

function escapeHtml(text: string) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function renderFigure(image: Tokens.Image) {
  const caption = escapeHtml(image.title?.trim() ?? '')
  return `<figure>
    <img src="${escapeHtml(image.href)}" alt="${escapeHtml(image.text)}" loading="lazy" decoding="async">
    <figcaption>${caption}</figcaption>
  </figure>\n`
}

export const articleMarkdown = new Marked({
  renderer: {
    paragraph({ tokens }) {
      // Only replace image-only paragraphs; figures cannot be nested inside <p>.
      const content = tokens.filter(token => token.type !== 'br' && token.raw.trim())
      if (!content.length || !content.every((token): token is Tokens.Image => token.type === 'image')) {
        return false
      }
      return content.map(renderFigure).join('')
    },
  },
})
