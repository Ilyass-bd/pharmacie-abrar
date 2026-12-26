import test from 'node:test'
import assert from 'node:assert/strict'
import config from '../site.config.json' with { type: 'json' }
import { moroccoNow, openState, dutyFor, whatsappUrl } from './rules.js'
import { strings } from './i18n.js'

// 23 December 2026 is a Wednesday. Times are given in Morocco.
const at = (day, time) => ({ day, weekday: new Date(`${day}T12:00:00Z`).getUTCDay(), minutes: Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) })

test('the clock is Morocco time', () => {
  assert.deepEqual(moroccoNow(new Date('2026-12-23T23:30:00Z')), { day: '2026-12-23', weekday: 3, minutes: 23 * 60 + 30 })
  // Morocco has been on GMT since 20 September 2026; summer 2026 was still GMT+1.
  assert.deepEqual(moroccoNow(new Date('2026-07-23T23:30:00Z')), { day: '2026-07-24', weekday: 5, minutes: 30 })
})

test('open during hours, closed at closing time', () => {
  assert.deepEqual(openState(config.hours, at('2026-12-23', '09:00')), { open: true, until: '20:30' })
  assert.equal(openState(config.hours, at('2026-12-23', '20:30')).open, false)
})

test('when closed it says when it opens next', () => {
  assert.equal(openState(config.hours, at('2026-12-23', '07:00')).inDays, 0)
  assert.equal(openState(config.hours, at('2026-12-23', '22:00')).inDays, 1)
  // Saturday evening: Sunday is closed, so Monday.
  assert.deepEqual(openState(config.hours, at('2026-12-26', '22:00')), { open: false, inDays: 2, weekday: 1, at: '09:00' })
})

test('before opening time, the night-duty pharmacy is still the one from yesterday', () => {
  assert.equal(dutyFor(config, at('2027-01-01', '07:00')).name, 'Pharmacie Exemple')
  assert.equal(dutyFor(config, at('2027-01-01', '10:00')).name, 'Pharmacie Modèle')
})

test('a date outside the list gives nothing, never old information', () => {
  assert.equal(dutyFor(config, at('2028-03-01', '10:00')), null)
})

test('the duty list has no gaps or overlaps', () => {
  for (let i = 1; i < config.duty.length; i++) {
    const after = new Date(Date.parse(`${config.duty[i - 1].to}T12:00:00Z`) + 864e5).toISOString().slice(0, 10)
    assert.equal(config.duty[i].from, after)
  }
})

test('the WhatsApp link keeps the question intact', () => {
  assert.equal(whatsappUrl('', 'a & b ?'), 'https://wa.me/?text=a%20%26%20b%20%3F')
})

test('every product has a known category and all three languages', () => {
  for (const p of config.products) {
    assert.ok(config.categories.includes(p.category), p.id)
    assert.equal(typeof p.available, 'boolean', p.id)
    for (const lang of ['fr', 'en', 'ar']) assert.ok(p.name[lang] && p.info[lang], `${p.id} ${lang}`)
  }
})

test('every service has all three languages and a price', () => {
  for (const service of config.services) {
    assert.equal(typeof service.price, 'number', service.name.fr)
    for (const lang of ['fr', 'en', 'ar']) assert.ok(service.name[lang] && service.info[lang], `${service.name.fr} ${lang}`)
  }
})

test('reviews are complete, and every language has the same steps and questions', () => {
  for (const r of config.reviews) {
    assert.ok(r.stars >= 1 && r.stars <= 5, r.name)
    for (const lang of ['fr', 'en', 'ar']) assert.ok(r.text[lang], `${r.name} ${lang}`)
  }
  for (const lang of ['en', 'ar']) {
    assert.equal(strings[lang].steps.length, strings.fr.steps.length)
    assert.equal(strings[lang].questions.length, strings.fr.questions.length)
  }
})

test('the three languages have the same texts', () => {
  const keys = (l) => Object.keys(strings[l]).sort()
  assert.deepEqual(keys('en'), keys('fr'))
  assert.deepEqual(keys('ar'), keys('fr'))
})

test('the colours keep text readable (WCAG AA)', () => {
  const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0)
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05)
  for (const [mode, c] of [['light', config.colors], ['dark', config.darkColors]]) {
    for (const [fg, bg] of [['ink', 'bg'], ['ink', 'card'], ['ink', 'soft'], ['muted', 'bg'], ['muted', 'card'], ['bg', 'ink'], ['brandInk', 'brand'], ['brandInk', 'panel'], ['accent', 'card'], ['yes', 'card'], ['no', 'card']]) {
      assert.ok(ratio(c[fg], c[bg]) >= 4.5, `${mode}: ${fg} on ${bg} is ${ratio(c[fg], c[bg]).toFixed(2)}`)
    }
  }
})
