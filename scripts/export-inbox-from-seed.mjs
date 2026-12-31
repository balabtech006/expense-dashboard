import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'

const seedPath = 'src/data/seedTransactions.ts'
if (!existsSync(seedPath)) {
  console.warn('seedTransactions.ts missing; skip inbox export')
  process.exit(0)
}

let text = readFileSync(seedPath, 'utf8')
const m = text.match(/export const SEED_TRANSACTIONS[^=]*=\s*(\[[\s\S]*\])\s*/)
if (!m) {
  console.error('Could not parse SEED_TRANSACTIONS array')
  process.exit(1)
}

// Convert legacy JavaScript array literals to JSON while preserving every
// character inside strings, including apostrophes, quotes and backslashes.
function legacyToJson(src) {
  const tokens = []
  let i = 0
  while (i < src.length) {
    const c = src[i]
    if (/\s/.test(c)) {
      i++
    } else if (c === "'" || c === '"') {
      const quote = c
      let value = ''
      let closed = false
      i++
      while (i < src.length) {
        const ch = src[i++]
        if (ch === quote) {
          closed = true
          break
        }
        if (ch !== '\\') {
          value += ch
          continue
        }
        if (i >= src.length) break
        const e = src[i++]
        const simple = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v' }
        if (Object.hasOwn(simple, e)) {
          value += simple[e]
        } else if (e === 'u' || e === 'x') {
          let hex
          if (e === 'u' && src[i] === '{') {
            const end = src.indexOf('}', i + 1)
            if (end < 0) throw new Error('Invalid unicode escape in SEED_TRANSACTIONS')
            hex = src.slice(i + 1, end)
            i = end + 1
          } else {
            const len = e === 'u' ? 4 : 2
            hex = src.slice(i, i + len)
            if (hex.length !== len) throw new Error('Invalid escape in SEED_TRANSACTIONS')
            i += len
          }
          if (!/^[0-9a-fA-F]+$/.test(hex)) throw new Error('Invalid escape in SEED_TRANSACTIONS')
          value += String.fromCodePoint(parseInt(hex, 16))
        } else if (e === '0' && !/[0-9]/.test(src[i] || '')) {
          value += '\0'
        } else if (e === '\r') {
          if (src[i] === '\n') i++
        } else if (e === '\n' || e === '\u2028' || e === '\u2029') {
          // Line continuation.
        } else {
          value += e
        }
      }
      if (!closed) throw new Error('Unterminated string in SEED_TRANSACTIONS')
      tokens.push({ text: JSON.stringify(value), string: true })
    } else {
      const word = src.slice(i).match(/^(?:-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[A-Za-z_$][A-Za-z0-9_$]*)/)
      const token = word ? word[0] : c
      tokens.push({ text: token, string: false })
      i += token.length
    }
  }

  const is = (token, value) => token && !token.string && token.text === value
  let out = ''
  for (let j = 0; j < tokens.length; j++) {
    const t = tokens[j]
    const prev = tokens[j - 1]
    const next = tokens[j + 1]
    if (is(t, ',') && (is(next, '}') || is(next, ']'))) continue
    if (!t.string && /^[A-Za-z_][A-Za-z0-9_]*$/.test(t.text) &&
        (is(prev, '{') || is(prev, ',')) && is(next, ':')) {
      out += JSON.stringify(t.text)
    } else {
      out += (out ? ' ' : '') + t.text
    }
  }
  return out
}

function parseSeed(src) {
  try {
    return JSON.parse(src)
  } catch {
    return JSON.parse(legacyToJson(src))
  }
}

const data = parseSeed(m[1])
mkdirSync('public/inbox', { recursive: true })
const body = data.map((t) => JSON.stringify(t)).join('\n') + '\n'
writeFileSync('public/inbox/transactions.jsonl', body)
console.log('exported inbox', data.length, 'rows', body.length, 'bytes')
