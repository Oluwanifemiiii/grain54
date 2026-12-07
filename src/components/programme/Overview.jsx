import { useState } from 'react';
import { Container, PlayIcon, SectionHeading } from '../ui.jsx';

/**
 * Overview with the programme film, hosted on YouTube. Shows the video's
 * thumbnail with our own play button, and only loads the YouTube player
 * once the visitor clicks play (keeps the page light).
 */
export default function Overview({ youtubeId, title = 'Programme overview', duration }) {
  const [playing, setPlaying] = useState(false);

  return (
    <Container as="section" id="film" className="section split split--video">
      <div className="split__text">
        <SectionHeading
          eyebrow="OVERVIEW"
          title="One facility. Many markets. Local banking strength."
        />
        <p className="body-lg">
          One consolidated programme, allocated country by country and delivered through partner
          banks that know their markets.
        </p>
      </div>

      <div className="video">
        {playing ? (
          <iframe
            className="video__media"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            style={{ border: 0 }}
          />
        ) : (
          <>
            <img
              className="video__media"
              src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`}
              alt=""
              loading="lazy"
            />
            <div aria-hidden="true" className="video__shade" />
            <button
              type="button"
              className="video__play"
              aria-label={`Play video: ${title}`}
              onClick={() => setPlaying(true)}
            >
              <PlayIcon size={34} color="#25308A" />
            </button>
            {duration && <span className="video__time">{duration}</span>}
          </>
        )}
      </div>
    </Container>
  );
}
