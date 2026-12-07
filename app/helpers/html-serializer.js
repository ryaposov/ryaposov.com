import { asLink, RichTextNodeType as Element } from '@prismicio/client'
import escape from 'lodash.escape'
import linkResolver from './link-resolver'

// Rich text serializer for @prismicio/client v7 `asHTML`.
// Returning null falls back to the default serialization (e.g. `<p>` for paragraphs).
export default function htmlSerializer (type, node, text, children) {
  if (type === Element.oList) {
    return `<ol class="app-list-disc app-ml-20">${children}</ol>`
  }

  if (type === Element.list) {
    return `<ul class="app-list-disc app-ml-20">${children}</ul>`
  }

  if (type === Element.listItem || type === Element.oListItem) {
    return `<li class="app-mb-8 app-pl-8 last:app-mb-initial">${children}</li>`
  }

  if (type === Element.hyperlink) {
    const url = asLink(node.data, { linkResolver })

    if (node.data.link_type === 'Document') {
      return `<a href="${url}">${children}</a>`
    }

    const target = node.data.target ? ` target="${node.data.target}" rel="noopener"` : ''

    return `<a class="link" href="${url}"${target}>${children}</a>`
  }

  if (type === Element.image) {
    let result = `<img src="${node.url}" alt="${node.alt || ''}" copyright="${node.copyright || ''}">`

    if (node.linkTo) {
      const url = asLink(node.linkTo, { linkResolver })
      const target = node.linkTo.target ? ` target="${node.linkTo.target}" rel="noopener"` : ''

      result = `<a href="${url}"${target}>${result}</a>`
    }

    return `<p class="${[node.label || '', 'block-img'].join(' ')}">${result}</p>`
  }

  if (type === Element.preformatted) {
    const source = node.text || ''

    // Raw HTML embeds are marked with a `data-render` attribute
    if (source.includes('data-render')) {
      return `<div class="embed">${source}</div>`
    }

    // Code blocks start with a `/* language */` line
    const match = source.match(/^\s*\/\*(.+?)\*\/[ \t]*\n?/)
    const language = match ? match[1].trim() : 'none'
    const body = match ? source.slice(match[0].length) : source

    return `<div class="code"><pre class="language-${language}"><code>${escape(body)}</code></pre></div>`
  }

  if (type === Element.span) {
    // Inline `code` written with backticks
    return text
      ? escape(text)
        .replace(/\n/g, '<br />')
        .replace(/`(.+?)`/g, (_, inner) => `<span class="backtick">${inner}</span>`)
      : null
  }

  return null
}
