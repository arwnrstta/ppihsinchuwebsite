import { useTranslation } from 'react-i18next'
import { contact, socialLinks } from '../config/site.js'
import { formatEventDate, formatMonth } from '../utils/eventHelpers.js'
import { useLocalize } from '../utils/localize.js'
import CabinetLabel from './CabinetLabel.jsx'
import { EventPoster } from './EventCard.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import './NoUpcomingEvents.css'

/*
 * NO UPCOMING EVENTS
 * ------------------
 * Shown in the Events section in place of the large "Next event" card
 * while nothing is coming up, so the section never feels empty:
 *
 *   1. A short message with buttons to follow Instagram and join the
 *      community chat (contact.communityChatUrl in src/config/site.js;
 *      the chat button is hidden while that link is empty).
 *   2. The most recent event, with its documentation link if it has one.
 *   3. "What usually happens each year": a timeline built from the events
 *      that have a "series" (see src/data/events.js). It shows typical
 *      timing only, never confirmed dates.
 *
 * Props:
 *   latestEvent - the most recent past event (or undefined)
 *   timeline    - [{ month, series }] from getYearlyTimeline()
 *   onOpen      - opens an event's details window
 */
export default function NoUpcomingEvents({ latestEvent, timeline, onOpen }) {
  const { t } = useTranslation()
  const instagramUrl = socialLinks.find((link) => link.id === 'instagram')?.url
  const chatUrl = contact.communityChatUrl

  return (
    <div className="no-upcoming">
      <Reveal className="no-upcoming__intro">
        <p className="eyebrow">{t('events.upcoming')}</p>
        <h3 className="no-upcoming__title">{t('events.empty.title')}</h3>
        <p className="no-upcoming__text">{t('events.empty.text')}</p>
        {(instagramUrl || chatUrl) && (
          <div className="no-upcoming__actions">
            {instagramUrl && (
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="button button--primary">
                <Icon name="instagram" size={18} />
                {t('events.empty.followInstagram')}
                <span className="visually-hidden">{t('common.opensNewTab')}</span>
              </a>
            )}
            {chatUrl && (
              <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="button button--outline">
                <Icon name="users" size={18} />
                {t('events.empty.joinChat')}
                <span className="visually-hidden">{t('common.opensNewTab')}</span>
              </a>
            )}
          </div>
        )}
      </Reveal>

      <div className="no-upcoming__grid">
        {latestEvent && <LatestEvent event={latestEvent} onOpen={onOpen} />}
        {timeline.length > 0 && <YearlyTimeline timeline={timeline} />}
      </div>
    </div>
  )
}

/* The most recent past event, with its documentation link. */
function LatestEvent({ event, onOpen }) {
  const { t, i18n } = useTranslation()
  const localizeText = useLocalize()

  return (
    <Reveal as="article" className="no-upcoming__panel latest-event" delay={80}>
      <h4 className="no-upcoming__panel-title">{t('events.empty.latest')}</h4>
      <div className="latest-event__body">
        <div className="latest-event__poster">
          <EventPoster event={event} />
        </div>
        <div className="latest-event__text">
          <CabinetLabel name={event.cabinet} />
          <p className="latest-event__date">{formatEventDate(event, i18n.language)}</p>
          <h5 className="latest-event__title">{localizeText(event.title)}</h5>
          <div className="latest-event__actions">
            {event.documentationUrl ? (
              <a
                href={event.documentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button--primary"
              >
                <Icon name="image" size={18} />
                {t('events.viewDocumentation')}
                <span className="visually-hidden">{t('common.opensNewTab')}</span>
              </a>
            ) : (
              <p className="latest-event__note">{t('events.documentationSoon')}</p>
            )}
            <button type="button" className="button button--outline" onClick={() => onOpen(event.id)}>
              {t('events.viewDetails')}
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

/* The usual month of each recurring event, from August to July. */
function YearlyTimeline({ timeline }) {
  const { t, i18n } = useTranslation()
  const localizeText = useLocalize()

  return (
    <Reveal as="section" className="no-upcoming__panel" delay={160} aria-labelledby="yearly-timeline-title">
      <h4 id="yearly-timeline-title" className="no-upcoming__panel-title">
        {t('events.empty.timelineTitle')}
      </h4>
      <ol className="yearly-timeline">
        {timeline.map(({ month, series }) => (
          <li key={localizeText(series)} className="yearly-timeline__item">
            <span className="yearly-timeline__month">{formatMonth(month, i18n.language)}</span>
            <span className="yearly-timeline__name">{localizeText(series)}</span>
          </li>
        ))}
      </ol>
      <p className="no-upcoming__note">
        <Icon name="info" size={16} />
        {t('events.empty.timelineNote')}
      </p>
    </Reveal>
  )
}

/*
 * Planned events without a date ("tentativeEvents" in src/data/events.js):
 * name and month only, marked "Tentative". Shown under the upcoming events.
 */
export function TentativeEvents({ events }) {
  const { t, i18n } = useTranslation()
  const localizeText = useLocalize()
  if (events.length === 0) return null

  return (
    <Reveal as="section" className="tentative-events" aria-labelledby="tentative-events-title">
      <h3 id="tentative-events-title" className="tentative-events__title">
        {t('events.tentative.title')}
      </h3>
      <ul className="tentative-events__list">
        {events.map((event) => (
          <li key={event.id ?? event.month} className="tentative-events__item">
            <span className="chip chip--outline">{t('events.tentative.label')}</span>
            <span className="tentative-events__month">{formatMonth(event.month, i18n.language)}</span>
            <span className="tentative-events__name">{localizeText(event.title)}</span>
            <span className="tentative-events__note">{t('events.tentative.detailsSoon')}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
