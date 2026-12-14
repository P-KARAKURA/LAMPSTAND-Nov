// Fails if fr.js and en.js don't have the same keys and list lengths.
// Run with: npm run check:i18n
import en from '../src/i18n/content/en.js'
import fr from '../src/i18n/content/fr.js'

const problems = []

function compare(a, b, path) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) problems.push(`${path}: list length differs`)
    else a.forEach((item, i) => compare(item, b[i], `${path}[${i}]`))
  } else if (a && typeof a === 'object') {
    for (const key of new Set([...Object.keys(a), ...Object.keys(b ?? {})])) {
      if (!(key in a)) problems.push(`${path}.${key}: only in fr`)
      else if (!b || !(key in b)) problems.push(`${path}.${key}: missing in fr`)
      else compare(a[key], b[key], `${path}.${key}`)
    }
  } else if (typeof a !== typeof b) {
    problems.push(`${path}: type differs`)
  }
}

compare(en, fr, 'content')
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log('en and fr translations match.')
