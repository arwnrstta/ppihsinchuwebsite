import { useTranslation } from 'react-i18next'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import { reportProblem } from '../data/resources.js'
import { getHelpNumbers } from '../utils/resourceHelpers.js'
import { useLocalize } from '../utils/localize.js'
import './Help.css'

/*
 * NEED HELP?
 * ----------
 * Its own section (#help), so https://ppihsinchu.org/#help can be shared on
 * Instagram, LINE or in slides. Linked from the navbar, the footer, Connect
 * With Us and the emergency hotlines in Student Resources.
 *
 *   - Student protection and complaints: a short explanation and the
 *     complaint form.
 *   - The KDEI Taipei WhatsApp hotline.
 *   - A compact row of emergency numbers to tap and call. The full list of
 *     hotlines stays in Student Resources -> Healthcare & Emergency.
 *
 * The form link and numbers: "reportProblem" in src/data/resources.js
 * The texts: src/locales/, under "help"
 *
 * Props:
 *   onShowHotlines - opens the Healthcare & Emergency category (App.jsx)
 */
export default function Help({ onShowHotlines }) {
  const { t } = useTranslation()
  const localizeText = useLocalize()
  const { formUrl, hotlines } = reportProblem
  const numbers = getHelpNumbers()

  function handleHotlinesClick(event) {
    event.preventDefault()
    onShowHotlines()
  }

  return (
    <section id="help" className="section help" aria-labelledby="help-title">
      <div className="container">
        <Reveal className="help__card">
          <div className="help__main">
            <span className="help__icon" aria-hidden="true">
              <Icon name="shield" size={26} />
            </span>
            <div className="help__text">
              <p className="eyebrow">{t('help.label')}</p>
              <h2 id="help-title" className="help__title">
                {t('help.title')}
              </h2>
              <p>{t('help.text')}</p>
              <a href={formUrl} target="_blank" rel="noopener noreferrer" className="button button--primary">
                {t('help.openForm')}
                <Icon name="externalLink" size={18} />
                <span className="visually-hidden">{t('common.opensNewTab')}</span>
              </a>
            </div>
          </div>

          <div className="help__side">
            <h3 className="help__side-title">{t('help.kdeiTitle')}</h3>
            <ul className="help__whatsapp">
              {hotlines.map(({ number, whatsappUrl }) => (
                <li key={number}>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="help__pill">
                    <Icon name="phone" size={18} />
                    <span>{number}</span>
                    <span className="visually-hidden">
                      {t('help.whatsapp')}, {t('common.opensNewTab')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {numbers.length > 0 && (
            <div className="help__emergency">
              <div className="help__emergency-header">
                <h3 className="help__side-title">{t('help.emergencyTitle')}</h3>
                <p className="help__emergency-note">
                  <Icon name="alert" size={16} />
                  {t('help.emergency')}
                </p>
              </div>
              <ul className="help__numbers">
                {numbers.map(({ id, name, phone }) => {
                  const label = t(`help.numbers.${id}`, { defaultValue: localizeText(name) })
                  return (
                    <li key={id}>
                      <a href={phone.href} className="help__number">
                        <span className="help__number-digits">{phone.display}</span>
                        <span className="help__number-label">{label}</span>
                        <span className="visually-hidden">, {t('help.call')}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
              <a href="#resources" className="text-link help__all" onClick={handleHotlinesClick}>
                {/* The arrow is text, so it stays after the last word when the line wraps. */}
                {t('help.allHotlines')} →
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
