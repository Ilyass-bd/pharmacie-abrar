import { useEffect, useState } from 'react'
import config from '../site.config.json'
import { strings } from './i18n.js'
import { dutyFor, mapsUrl, moroccoNow, openState, telUrl, whatsappUrl } from './rules.js'
import Art from './Art.jsx'
import { applyTheme, startsDark } from './theme.js'
import Stock from './Stock.jsx'
import MadeBy from './MadeBy.jsx'

const languages = { fr: 'Français', en: 'English', ar: 'العربية' }
const weekOrder = [1, 2, 3, 4, 5, 6, 0]

// Some phones block storage (private browsing); the site must still work.
const savedLang = () => { try { return localStorage.getItem('ph-lang') } catch { return null } }

/** Weekday name in the chosen language (4 January 2026 was a Sunday). */
const dayName = (weekday, lang) => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-MA' : lang, { weekday: 'long', timeZone: 'UTC' }).format(Date.UTC(2026, 0, 4 + weekday, 12))

function statusText(state, t, lang) {
  if (state.open) return t.openUntil.replace('{t}', state.until)
  const text = state.inDays === 0 ? t.closedToday : state.inDays === 1 ? t.closedTomorrow : t.closedLater
  return text.replace('{t}', state.at).replace('{d}', dayName(state.weekday, lang))
}

const Phone = ({ number }) => <a href={telUrl(number)} dir="ltr">{number}</a>

export default function App() {
  const [lang, setLang] = useState(() => (strings[savedLang()] ? savedLang() : 'fr'))
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [now, setNow] = useState(() => moroccoNow())
  const t = strings[lang]
  const [dark, setDark] = useState(startsDark)

  // Save only when the visitor chooses, so others keep following their phone.
  function toggleDark() {
    applyTheme(!dark)
    setDark(!dark)
    try { localStorage.setItem('ph-theme', dark ? 'light' : 'dark') } catch { /* ignore */ }
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = config.name
    try { localStorage.setItem('ph-lang', lang) } catch { /* ignore */ }
  }, [lang])

  // Keep "open now" true while the page stays open.
  useEffect(() => {
    const timer = setInterval(() => setNow(moroccoNow()), 30_000)
    return () => clearInterval(timer)
  }, [])

  const state = openState(config.hours, now)
  const duty = dutyFor(config, now)
  const needle = query.trim().toLocaleLowerCase()
  const shown = config.products.filter((p) =>
    (category === 'all' || p.category === category) &&
    `${p.name[lang]} ${p.info[lang]} ${t[p.category]}`.toLocaleLowerCase().includes(needle))
  const hello = whatsappUrl(config.whatsappNumber, t.hello.replace('{s}', config.name))

  return (
    <>
      <header className="top">
        <a className="brand" href="#"><img src={`${import.meta.env.BASE_URL}${config.logo}`} alt="" width="30" height="30" />{config.name}</a>
        <div className="tools">
        <div role="group" aria-label={t.language} className="languages">
          {Object.entries(languages).map(([code, label]) => (
            <button key={code} lang={code} aria-pressed={lang === code} onClick={() => setLang(code)}>{label}</button>
          ))}
        </div>
        <button className="theme" aria-pressed={dark} aria-label={t.darkMode} title={t.darkMode} onClick={toggleDark}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {dark
              ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.500 17.500L5 19" /></>
              : <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" />}
          </svg>
        </button>
        </div>
      </header>

      <main>
        <section className="status">
          <h1 className={state.open ? 'open' : 'shut'}>{statusText(state, t, lang)}</h1>
          <p>{config.address[lang]}</p>
          <div className="actions">
            <a href={telUrl(config.phone)}>{t.call}</a>
            <a href={mapsUrl(config.mapsQuery)} target="_blank" rel="noreferrer">{t.directions}</a>
            <a href={hello} target="_blank" rel="noreferrer">{t.whatsapp}</a>
          </div>
        </section>

        <section aria-labelledby="products-title">
          <h2 id="products-title">{t.products}</h2>
          <input className="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} />
          <div className="filters" role="group" aria-label={t.products}>
            {['all', ...config.categories].map((c) => (
              <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{t[c]}</button>
            ))}
          </div>
          <p className="notice">{t.noOnline}</p>
          {shown.length === 0 && <p role="status">{t.noResults}</p>}
          <ul className="products">
            {shown.map((p) => (
              <li key={p.id}>
                <div className="photo"><Art id={p.id} size={120} /></div>
                <h3>{p.name[lang]}</h3>
                <p>{p.info[lang]}</p>
                {config.showPrices && <strong>{p.price} {t.dh}</strong>}
                <Stock product={p} lang={lang} t={t} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="how-title">
          <h2 id="how-title">{t.how}</h2>
          <ol className="steps">
            {t.steps.map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="services-title">
          <h2 id="services-title">{t.services}</h2>
          <ul className="services">
            {config.services.map((service) => (
              <li key={service.name.fr}>
                <div>
                  <h3>{service.name[lang]}</h3>
                  <p>{service.info[lang]}</p>
                </div>
                {config.showPrices && <strong>{service.price ? `${service.price} ${t.dh}` : t.free}</strong>}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="reviews-title">
          <h2 id="reviews-title">{t.reviews}</h2>
          <p className="notice">{t.sampleReviews}</p>
          <ul className="reviews">
            {config.reviews.map((r) => (
              <li key={r.name}>
                <span className="stars" role="img" aria-label={t.stars.replace('{n}', r.stars)}>{'★'.repeat(r.stars) + '☆'.repeat(5 - r.stars)}</span>
                <blockquote>{r.text[lang]}</blockquote>
                <p>{r.name}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="info">
          <section className="duty">
            <h2>{t.duty}</h2>
            {duty ? (
              <>
                <p><strong>{duty.name}</strong><br />{duty.address}<br /><Phone number={duty.phone} /></p>
                <a className="button" href={telUrl(duty.phone)}>{t.dutyCall}</a>
              </>
            ) : <p>{t.noDuty}</p>}
          </section>

          <section className="week">
            <h2>{t.hours}</h2>
            <dl>
              {weekOrder.map((d) => (
                <div key={d} className={d === now.weekday ? 'today' : undefined}>
                  <dt>{dayName(d, lang)}</dt>
                  <dd>{config.hours[d] ? <bdi dir="ltr">{config.hours[d].join(' – ')}</bdi> : t.closed}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section className="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">{t.faq}</h2>
          {t.questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      </main>

      <footer>
        <h2>{t.contact}</h2>
        <p>{config.address[lang]}</p>
        <p>{t.phone}: <Phone number={config.phone} /></p>
      <MadeBy lang={lang} /></footer>
    </>
  )
}
