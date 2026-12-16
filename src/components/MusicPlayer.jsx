import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { WEDDING_CONFIG } from '../data/translations';

/* =========================================================================
   MUSIC PLAYER SETUP (MOBILE-FRIENDLY)
   1) Primary: Drop your custom audio file into /public/your-wedding-music.mp3
      (Plays reliably on all mobile browsers including iOS & WhatsApp WebView)
   2) Fallback: Preloads the YouTube IFrame API on mount so mobile tap gestures
      can trigger playback synchronously without losing the user-gesture token.
   ========================================================================= */

const MusicPlayer = forwardRef(function MusicPlayer({ t }, ref) {
  const audioRef = useRef(null);
  const modeRef = useRef('html5'); // 'html5' | 'youtube'
  const ytPlayerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const pendingYtPlayRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);

  const initYouTubePlayer = () => {
    modeRef.current = 'youtube';

    const createPlayer = () => {
      if (ytPlayerRef.current || !window.YT || !window.YT.Player) return;
      ytPlayerRef.current = new window.YT.Player('ytPlayer', {
        height: '200',
        width: '200',
        videoId: WEDDING_CONFIG.youtubeVideoId,
        playerVars: {
          autoplay: 0,
          loop: 1,
          playlist: WEDDING_CONFIG.youtubeVideoId,
          controls: 0,
          playsinline: 1,
          rel: 0,
          enablejsapi: 1,
          origin: window.location.origin
        },
        events: {
          onReady: (event) => {
            ytReadyRef.current = true;
            try {
              const iframe = event.target.getIframe();
              if (iframe) {
                iframe.setAttribute('allow', 'autoplay; encrypted-media');
              }
            } catch (_) {
              // ignore attribute errors
            }

            if (pendingYtPlayRef.current) {
              pendingYtPlayRef.current = false;
              try {
                event.target.unMute();
                event.target.setVolume(80);
                event.target.playVideo();
              } catch (_) {
                setIsPlaying(false);
              }
            }
          },
          onStateChange: (event) => {
            if (modeRef.current !== 'youtube' || !window.YT) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (event.data === window.YT.PlayerState.ENDED) {
              event.target.playVideo();
            }
          },
          onError: () => {
            setIsPlaying(false);
          }
        }
      });
    };

    if (!document.getElementById('yt-iframe-api')) {
      window.onYouTubeIframeAPIReady = createPlayer;
      const tag = document.createElement('script');
      tag.id = 'yt-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    } else if (window.YT && window.YT.Player) {
      createPlayer();
    }
  };

  // Pre-check whether local MP3 actually exists; otherwise pre-warm YouTube on mount
  useEffect(() => {
    let cancelled = false;

    fetch(WEDDING_CONFIG.audioSrc, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const ctype = res.headers.get('content-type') || '';
        const isAudio = res.ok && (ctype.includes('audio') || ctype.includes('octet-stream'));
        if (!isAudio) {
          initYouTubePlayer();
        }
      })
      .catch(() => {
        if (!cancelled) {
          initYouTubePlayer();
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const playYouTubeSync = () => {
    modeRef.current = 'youtube';
    if (ytReadyRef.current && ytPlayerRef.current) {
      pendingYtPlayRef.current = false;
      try {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(80);
        ytPlayerRef.current.playVideo();
      } catch (_) {
        setIsPlaying(false);
      }
    } else {
      pendingYtPlayRef.current = true;
      initYouTubePlayer();
    }
  };

  useImperativeHandle(ref, () => ({
    startMusic() {
      if (modeRef.current === 'html5' && audioRef.current) {
        audioRef.current.muted = false;
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setIsPlaying(true))
            .catch(() => {
              playYouTubeSync();
            });
        }
      } else {
        playYouTubeSync();
      }
    }
  }));

  const handleToggle = () => {
    if (modeRef.current === 'html5' && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.muted = false;
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => playYouTubeSync());
      }
      return;
    }

    if (!ytReadyRef.current || !ytPlayerRef.current) {
      playYouTubeSync();
      return;
    }

    if (isPlaying) {
      ytPlayerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      ytPlayerRef.current.unMute();
      ytPlayerRef.current.setVolume(80);
      ytPlayerRef.current.playVideo();
    }
  };

  return (
    <>
      <audio ref={audioRef} id="weddingAudio" loop preload="auto" playsInline>
        <source
          src={WEDDING_CONFIG.audioSrc}
          type="audio/mpeg"
          onError={() => {
            initYouTubePlayer();
          }}
        />
      </audio>

      <div className="yt-fallback-wrap" aria-hidden="true">
        <div id="ytPlayer" />
      </div>

      <div className="music-widget">
        <button
          type="button"
          className={`music-fab${isPlaying ? ' is-playing' : ''}`}
          aria-label="সঙ্গীত চালু বা বন্ধ করুন"
          title="সঙ্গীত চালু / বন্ধ করুন"
          onClick={handleToggle}
        >
          <span className="eq-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="music-state-text">
            {isPlaying ? t.musicPlaying : t.musicPaused}
          </span>
        </button>

        <a
          href={WEDDING_CONFIG.youtubeSongUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="yt-song-pill"
          aria-label="ইউটিউবে গান শুনুন"
          title="ইউটিউবে গান শুনুন"
        >
          <span aria-hidden="true">♫</span> <span>{t.ytLinkText}</span>
        </a>
      </div>
    </>
  );
});

export default MusicPlayer;
