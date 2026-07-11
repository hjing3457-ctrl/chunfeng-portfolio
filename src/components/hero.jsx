import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile.js';

const MUSIC_AUDIO_SOURCE = '/audio/red-high-heels.flac';

function formatTwoDigits(value) {
  return String(value).padStart(2, '0');
}

function getLocalClock() {
  const currentDate = new Date();

  return {
    time: `${formatTwoDigits(currentDate.getHours())}:${formatTwoDigits(currentDate.getMinutes())}`,
    date: [
      currentDate.getFullYear(),
      formatTwoDigits(currentDate.getMonth() + 1),
      formatTwoDigits(currentDate.getDate()),
    ].join('.'),
  };
}

function HeroMusicCard() {
  const audioRef = useRef(null);
  const [clock, setClock] = useState(getLocalClock);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [playbackError, setPlaybackError] = useState('');

  useEffect(() => {
    const clockTimer = window.setInterval(() => {
      setClock(getLocalClock());
    }, 60 * 1000);

    return () => {
      window.clearInterval(clockTimer);
    };
  }, []);

  async function handleTogglePlayback() {
    const audioElement = audioRef.current;

    if (!audioElement) {
      return;
    }

    if (isPlaying) {
      audioElement.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setPlaybackError('');
      await audioElement.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setPlaybackError('音频文件暂时无法播放');
    }
  }

  function handleTimeUpdate() {
    const audioElement = audioRef.current;

    if (!audioElement || !Number.isFinite(audioElement.duration) || audioElement.duration === 0) {
      setProgress(0);
      return;
    }

    setProgress((audioElement.currentTime / audioElement.duration) * 100);
  }

  function handlePlaybackEnded() {
    const audioElement = audioRef.current;

    if (audioElement) {
      audioElement.currentTime = 0;
    }

    setIsPlaying(false);
    setProgress(0);
  }

  function handlePlaybackError() {
    setIsPlaying(false);
    setProgress(0);
    setPlaybackError('音频文件暂时无法播放');
  }

  return (
    <article className="hero-widget music-widget" aria-label="今日循环播放器">
      <div className="clock-shell">
        <div className="music-widget-topline">
          <span className={isPlaying ? 'music-dot is-playing' : 'music-dot'} />
          <span>{profile.musicCard.eyebrow}</span>
        </div>
        <div className="clock-display">
          <strong>{profile.musicCard.title}</strong>
          <div className="clock-meta" aria-label="当前本地时间和日期">
            <span className="clock-time">{clock.time}</span>
            <span className="clock-date">{clock.date}</span>
          </div>
        </div>
        <p>{profile.musicCard.description}</p>
        <div className="player-control-row">
          <button
            aria-label={isPlaying ? '暂停红色高跟鞋' : '播放红色高跟鞋'}
            className={isPlaying ? 'pause-button is-playing' : 'pause-button'}
            onClick={handleTogglePlayback}
            type="button"
          >
            {isPlaying ? (
              <>
                <i />
                <i />
              </>
            ) : (
              <span className="play-triangle" />
            )}
          </button>
          <div className={isPlaying ? 'music-bars is-playing' : 'music-bars'} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="music-progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        {playbackError ? <span className="music-error">{playbackError}</span> : null}
      </div>
      <audio
        onCanPlay={() => setPlaybackError('')}
        onEnded={handlePlaybackEnded}
        onError={handlePlaybackError}
        onLoadedMetadata={handleTimeUpdate}
        onTimeUpdate={handleTimeUpdate}
        preload="metadata"
        ref={audioRef}
        src={MUSIC_AUDIO_SOURCE}
      />
    </article>
  );
}

function HeroSignatureCard() {
  return (
    <article className="hero-widget signature-widget" aria-label="个人签名">
      <p>{profile.signature.quote}</p>
      <span>{profile.signature.author}</span>
    </article>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-background" aria-hidden="true" />
      <div className="hero-content">
        <p className="eyebrow">Portfolio · AI Practice · Personal Growth</p>
        <h1>
          {profile.heroTitleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p className="hero-description">{profile.heroDescription}</p>
        <div className="hero-role-tags" aria-label="个人身份标签">
          {profile.roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#status">
            看看我在做什么
          </a>
          <a className="button button-secondary" href="#projects">
            查看精选作品
          </a>
        </div>
      </div>
      <div className="hero-visual" aria-label="AI 探索视觉区域">
        <div className="hero-visual-group">
          <div className="orbital-card">
            <div className="visual-orb" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            {profile.heroTags.map((tag, index) => (
              <span className={`orbit-tag orbit-tag-${index + 1}`} key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className="hero-widget-row">
            <HeroMusicCard />
            <HeroSignatureCard />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
