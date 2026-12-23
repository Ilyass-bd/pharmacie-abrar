import { useState } from 'react'
import config from '../site.config.json'
import { whatsappUrl } from './rules.js'

/** "In stock?" button: shows the answer from the settings file, then offers WhatsApp. */
export default function Stock({ product, lang, t }) {
  const [asked, setAsked] = useState(false)
  const name = product.name[lang]
  const question = (product.available ? t.question : t.questionOut).replace('{s}', config.name).replace('{p}', name)
  return (
    <div className="stock">
      <div role="status">
        {asked && (
          <p className={product.available ? 'yes' : 'no'}>
            <span aria-hidden="true">{product.available ? '✓' : '✕'}</span>
            {product.available ? t.available : t.unavailable}
          </p>
        )}
      </div>
      {!asked && <p className="hint">{t.askHint}</p>}
      {asked ? (
        <a className="ask" target="_blank" rel="noreferrer" href={whatsappUrl(config.whatsappNumber, question)}>
          {product.available ? t.reserve : t.askWhen}
        </a>
      ) : (
        <button className="ask" title={t.askHint} onClick={() => setAsked(true)} aria-label={t.askLabel.replace('{p}', name)}>{t.ask}</button>
      )}
    </div>
  )
}
