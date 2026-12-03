import { useRef, useState } from 'react';
import { Container, PlayIcon, SectionHeading } from '../ui.jsx';

/**
 * Overview with the programme film. Pass `videoSrc` (and optionally `poster`)
 * once the film exists; until then the frame shows a labelled placeholder.
 */
export default function Overview({ videoSrc, poster, duration }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    if (!videoRef.current) return;
    videoRef.current.play();
    setPlaying(true);
  };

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
        {videoSrc ? (
          <video
            ref={videoRef}
            className="video__media"
            src={videoSrc}
            poster={poster}
            controls={playing}
            preload="metadata"
            onPause={() => setPlaying(false)}
            onPlay={() => setPlaying(true)}
          />
        ) : (
          <span className="video__placeholder">[Programme overview video · poster frame]</span>
        )}
        {!playing && (
          <>
            <div aria-hidden="true" className="video__shade" />
            <button
              type="button"
              className="video__play"
              aria-label="Play the programme overview"
              onClick={play}
              disabled={!videoSrc}
            >
              <PlayIcon size={34} color="#25308A" />
            </button>
            <span className="video__time">{duration ?? '[__:__]'}</span>
          </>
        )}
      </div>
    </Container>
  );
}
