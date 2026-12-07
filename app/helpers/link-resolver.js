// Returns the site path for a Prismic document
export default function linkResolver (doc) {
  // Single custom type "home"
  if (doc.type === 'home') {
    return '/'
  }

  // Repeatable custom type "page" (has a UID field)
  if (doc.type === 'page') {
    return '/page/' + doc.uid
  }

  return '/'
}
