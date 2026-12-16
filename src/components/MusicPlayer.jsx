import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { WEDDING_CONFIG } from '../data/translations';

/* =========================================================================
   MUSIC PLAYER SETUP
   1) Primary: Drop your custom audio file into /public/your-wedding-music.mp3
   2) Fallback: Automatically falls back to the YouTube song (GfEnBA2dPPA)
      if your-wedding-music.mp3 is not present or fails to play.
   ========================================================================= */

const MusicPlayer = forwardRef(function MusicPlayer({ t }, ref) {
  const audioRef = useRef(null);
  const modeRef = useRef('html5'); // 'html5' | 'youtube'
  const ytPlayerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const pendingYtPlayRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);

  const activateYouTubeFallback = () => {
    modeRef.current = 'youtube';
    pendingYtPlayRef.current = true;

    const initPlayer = () => {
      if (ytPlayerRef.current || !window.YT || !window.YT.Player) return;
      ytPlayerRef.current = new window.YT.Player('ytPlayer', {
        height: '200',
        width: '200',
        videoId: WEDDING_CONFIG.youtubeVideoId,
        playerVars: {
          autoplay: 0,
          loop: 1,
          playlist: WEDDING_CONFIG.youtubeVideoId,
          controls: 0
        },
        events: {
          onReady: () => {
            ytReadyRef.current = true;
            if (pendingYtPlayRef.current) {
              pendingYtPlayRef.current = false;
              try {
                ytPlayerRef.current.unMute();
                ytPlayerRef.current.setVolume(75);
                ytPlayerRef.current.playVideo();
                setIsPlaying(true);
              } catch (_) {
                setIsPlaying(false);
              }
            }
          },
          onStateChange: (event) => {
            if (modeRef.current === 'youtube' && window.YT) {
              if (event.data === window.YT.PlayerState.ENDED) {
                ytPlayerRef.current.playVideo();
              }
            }
          }
        }
      });
    };

    if (!document.getElementById('yt-iframe-api')) {
      window.onYouTubeIframeAPIReady = initPlayer;
      const tag = document.createElement('script');
      tag.id = 'yt-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    } else if (window.YT && window.YT.Player) {
      initPlayer();
    }

    if (ytReadyRef.current && ytPlayerRef.current) {
      pendingYtPlayRef.current = false;
      ytPlayerRef.current.unMute();
      ytPlayerRef.current.setVolume(75);
      ytPlayerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  useImperativeHandle(ref, () => ({
    startMusic() {
      if (modeRef.current === 'html5' && audioRef.current) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setIsPlaying(true))
            .catch(() => activateYouTubeFallback());
        }
      } else {
        activateYouTubeFallback();
      }
    }
  }));

  const handleToggle = () => {
    if (modeRef.current === 'html5' && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => activateYouTubeFallback());
      }
      return;
    }

    if (!ytReadyRef.current || !ytPlayerRef.current) {
      activateYouTubeFallback();
      return;
    }

    if (isPlaying) {
      ytPlayerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      ytPlayerRef.current.unMute();
      ytPlayerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} id="weddingAudio" loop preload="auto">
        <source
          src={WEDDING_CONFIG.audioSrc}
          type="audio/mpeg"
          onError={() => {
            modeRef.current = 'youtube';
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
          aria-label="Toggle Background Wedding Music"
          title="Mute / Unmute Wedding Music"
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
          aria-label="Open Wedding Song on YouTube"
          title="Listen on YouTube"
        >
          <span aria-hidden="true">♫</span> <span>{t.ytLinkText}</span>
        </a>
      </div>
    </>
  );
});

export default MusicPlayer;
