import { useTranslation } from 'react-i18next'
import { reportProblem } from '../data/resources.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import './ReportProblem.css'

/*
 * NEED HELP? REPORT A PROBLEM
 * ---------------------------
 * Student protection and complaints: a short explanation, the complaint
 * form, the KDEI Taipei WhatsApp hotline, and a reminder to call 110 / 119
 * first in an emergency. Shown at the bottom of the Student Resources
 * section; "Connect With Us" links here (#report-a-problem).
 *
 * The form link and phone numbers: "reportProblem" in src/data/resources.js
 * The texts: src/locales/, under "resources" -> "report"
 */
export default function ReportProblem() {
  const { t } = useTranslation()
  const { formUrl, hotlines } = reportProblem

  return (
    <Reveal as="section" id="report-a-problem" className="report-problem" aria-labelledby="report-problem-title">
      <div className="report-problem__main">
        <span className="report-problem__icon" aria-hidden="true">
          <Icon name="shield" size={26} />
        </span>
        <div className="report-problem__text">
          <h3 id="report-problem-title" className="report-problem__title">
            {t('resources.report.title')}
          </h3>
          <p>{t('resources.report.text')}</p>
          <a href={formUrl} target="_blank" rel="noopener noreferrer" className="button button--primary">
            {t('resources.report.openForm')}
            <Icon name="externalLink" size={18} />
            <span className="visually-hidden">{t('common.opensNewTab')}</span>
          </a>
        </div>
      </div>

      <div className="report-problem__side">
        <h4 className="report-problem__side-title">{t('resources.report.kdeiTitle')}</h4>
        <ul className="report-problem__hotlines">
          {hotlines.map(({ number, whatsappUrl }) => (
            <li key={number}>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="report-problem__hotline">
                <Icon name="phone" size={18} />
                <span>{number}</span>
                <span className="visually-hidden">
                  {t('resources.report.whatsapp')}, {t('common.opensNewTab')}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="report-problem__emergency">
          <Icon name="alert" size={18} />
          {t('resources.report.emergency')}
        </p>
      </div>
    </Reveal>
  )
}
