import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { socialLinks, youtubeSpotlight } from '../config/site.js'
import { useLocalize } from '../utils/localize.js'
import { getYoutubeId } from '../utils/youtube.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import './YoutubeSpotlight.css'

/*
 * YOUTUBE SPOTLIGHT
 * -----------------
 * A video or live stream from the PPI Hsinchu YouTube channel, shown in the
 * Events section under the next event. Everything it shows is set in
 * "youtubeSpotlight" in src/config/site.js; with no videoUrl it is hidden.
 *
 * For a live stream, "startsAt" and "endsAt" decide the label by
 * themselves: "Live stream coming soon", then "Live now", then "Replay"
 * (or nothing, with afterEnd: 'hide'). Nobody has to remember to switch it.
 *
 * Like the homepage video, the YouTube player is NOT loaded with the page.
 * Visitors see the video's thumbnail with a play button, and the player
 * loads only after they press it.
 */
const statusLabels = {
  live: 'events.youtube.live',
  upcoming: 'events.youtube.upcoming',
  replay: 'events.youtube.replay',
  video: 'events.youtube.video',
}

/* 'upcoming', 'live', 'replay', 'hidden', or 'video' when no times are set. */
function getStreamStatus({ startsAt, endsAt, afterEnd }, now) {
  const start = Date.parse(startsAt)
  const end = Date.parse(endsAt)
  if (Number.isNaN(start) && Number.isNaN(end)) return 'video'
  if (!Number.isNaN(start) && now < start) return 'upcoming'
  if (Number.isNaN(end) || now <= end) return 'live'
  return afterEnd === 'hide' ? 'hidden' : 'replay'
}

export default function YoutubeSpotlight() {
  const { t } = useTranslation()
  const localizeText = useLocalize()
  const [isPlaying, setIsPlaying] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const { videoUrl, title, description, replayTitle, replayDescription } = youtubeSpotlight
  const videoId = getYoutubeId(videoUrl)
  // YouTube's large thumbnail, or the smaller one that every video has.
  const [thumbnail, setThumbnail] = useState(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`)
  const status = getStreamStatus(youtubeSpotlight, now)

  // While a stream is coming up or live, check the clock every minute so
  // the label changes without reloading the page.
  useEffect(() => {
    if (status !== 'upcoming' && status !== 'live') return undefined
    const timer = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(timer)
  }, [status])

  if (!videoId || status === 'hidden') return null

  const isLive = status === 'live'
  const isReplay = status === 'replay'
  const heading =
    (isReplay && localizeText(replayTitle)) || localizeText(title) || t('events.youtube.fallbackTitle')
  const text = (isReplay && localizeText(replayDescription)) || localizeText(description)
  const watchLabel = isLive
    ? t('events.youtube.watchLive')
    : isReplay
      ? t('events.youtube.watchReplay')
      : t('events.youtube.watchOnYoutube')
  const channelUrl = socialLinks.find((link) => link.id === 'youtube')?.url

  return (
    <Reveal as="article" className="youtube-spotlight" aria-labelledby="youtube-spotlight-title">
      <div className="youtube-spotlight__frame">
        {isPlaying ? (
          <iframe
            // youtube-nocookie.com is YouTube's privacy-friendly player.
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={heading}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <img
              src={thumbnail}
              alt={t('events.youtube.thumbnailAlt', { title: heading })}
              loading="lazy"
              decoding="async"
              width="1280"
              height="720"
              onError={() => setThumbnail(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)}
            />
            <button
              type="button"
              className="youtube-spotlight__play"
              onClick={() => setIsPlaying(true)}
            >
              <span className="youtube-spotlight__play-icon">
                <Icon name="play" size={26} />
              </span>
              <span className="visually-hidden">
                {isLive || isReplay ? watchLabel : t('events.youtube.play')}: {heading}
              </span>
            </button>
          </>
        )}
      </div>

      <div className="youtube-spotlight__body">
        <span className={`chip ${isLive ? 'chip--red youtube-spotlight__live' : 'chip--outline'}`}>
          {isLive ? <span className="youtube-spotlight__dot" aria-hidden="true" /> : <Icon name="youtube" size={14} />}
          {t(statusLabels[status] ?? statusLabels.video)}
        </span>

        <h3 id="youtube-spotlight-title" className="youtube-spotlight__title">
          {heading}
        </h3>
        {text && <p className="youtube-spotlight__description">{text}</p>}

        <div className="youtube-spotlight__actions">
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button button--primary"
          >
            {watchLabel}
            <Icon name="externalLink" size={18} />
            <span className="visually-hidden">{t('common.opensNewTab')}</span>
          </a>
          {channelUrl && (
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button--outline"
            >
              <Icon name="youtube" size={18} />
              {t('events.youtube.visitChannel')}
              <span className="visually-hidden">{t('common.opensNewTab')}</span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}
