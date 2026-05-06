const fs = require('fs')
const path = require('path')

const dir = '.lighthouseci'
const files = fs.readdirSync(dir).filter(f => f.endsWith('.json') && f.startsWith('lhr'))

if (files.length === 0) {
  console.error('No Lighthouse results found in .lighthouseci/')
  process.exit(1)
}

// Get the latest run
const latest = files.sort().slice(-1)[0]
const lhr = JSON.parse(fs.readFileSync(path.join(dir, latest)))
const a = lhr.audits
const c = lhr.categories

const score = (val) => Math.round(val * 100)
const ms = (val) => `${Math.round(val)} ms`
const status = (val, max) => val <= max ? '✅ PASS' : '❌ FAIL'

console.log('\n============================================')
console.log('  LIGHTHOUSE REPORT')
console.log(`  URL: ${lhr.finalUrl}`)
console.log('============================================')

console.log('\n--- SCORES ---')
console.log(`Performance  : ${score(c.performance.score)}`)
console.log(`Accessibility: ${score(c.accessibility.score)}`)
console.log(`SEO          : ${score(c.seo.score)}`)

console.log('\n--- METRICS ---')
const lcp  = a['largest-contentful-paint'].numericValue
const fcp  = a['first-contentful-paint'].numericValue
const cls  = a['cumulative-layout-shift'].numericValue
const tbt  = a['total-blocking-time'].numericValue
const si   = a['speed-index'].numericValue
const ttfb = a['server-response-time'].numericValue

console.log(`LCP  : ${ms(lcp).padEnd(10)} (threshold 2500ms)  ${status(lcp, 2500)}`)
console.log(`FCP  : ${ms(fcp).padEnd(10)} (threshold 1800ms)  ${status(fcp, 1800)}`)
console.log(`CLS  : ${cls.toFixed(3).padEnd(10)} (threshold 0.1)     ${status(cls, 0.1)}`)
console.log(`TBT  : ${ms(tbt).padEnd(10)} (threshold 200ms)   ${status(tbt, 200)}`)
console.log(`SI   : ${ms(si).padEnd(10)}`)
console.log(`TTFB : ${ms(ttfb).padEnd(10)} (threshold 800ms)   ${status(ttfb, 800)}`)

console.log('\n============================================\n')
