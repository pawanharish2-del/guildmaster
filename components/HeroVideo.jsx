'use client';

import { useEffect, useRef } from 'react';

export default function HeroVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay blocked by browser policy; poster/fallback image stays visible.
      });
    }
  }, []);

  return (
    <video
      ref={videoRef}
      id="hero-vid"
      className="w-full h-full object-cover object-center pointer-events-none"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/images/hero-fleet-sunset.png"
      disablePictureInPicture
      controlsList="nodownload noplaybackrate"
      aria-label="Guildmaster Aviation fleet showcase video"
    >
      <source src="/videos/guildmaster-showcase.mp4" type="video/mp4" />
    </video>
  );
}
