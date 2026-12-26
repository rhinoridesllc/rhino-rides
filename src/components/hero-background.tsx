import { useEffect, useRef, useState } from "react";

type NetworkInformation = {
  saveData?: boolean;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function saveDataEnabled() {
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  return Boolean(connection?.saveData);
}

export function HeroBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const usePosterOnly = () => {
      if (video) {
        video.pause();
        video.removeAttribute("autoplay");
      }
      setShowVideo(false);
    };

    const tryPlay = () => {
      if (!video) return;
      if (prefersReducedMotion() || saveDataEnabled()) {
        usePosterOnly();
        return;
      }

      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      const playAttempt = video.play();
      if (playAttempt) {
        playAttempt.catch(() => {
          usePosterOnly();
        });
      }
    };

    const onMotionChange = () => {
      if (motionQuery.matches) {
        usePosterOnly();
        return;
      }
      if (!saveDataEnabled()) {
        setShowVideo(true);
      }
    };

    if (prefersReducedMotion() || saveDataEnabled()) {
      usePosterOnly();
    } else {
      tryPlay();
    }

    motionQuery.addEventListener("change", onMotionChange);
    video?.addEventListener("error", usePosterOnly);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      video?.removeEventListener("error", usePosterOnly);
    };
  }, [showVideo]);

  return (
    <>
      <img
        src="/media/hero-poster.jpg"
        alt=""
        aria-hidden="true"
        className="hero-bg-media absolute inset-0 h-full w-full object-cover object-[65%_center] pointer-events-none md:object-center"
      />
      {showVideo ? (
        <video
          ref={videoRef}
          className="hero-bg-media hero-bg-video absolute inset-0 h-full w-full object-cover object-[65%_center] pointer-events-none motion-reduce:hidden md:object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/hero-poster.jpg"
          aria-hidden="true"
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          onError={() => {
            const video = videoRef.current;
            video?.pause();
            setShowVideo(false);
          }}
        >
          <source src="/media/hero-bg.webm" type="video/webm" />
          <source src="/media/hero-bg.mp4" type="video/mp4" />
        </video>
      ) : null}
      <div
        className="absolute inset-0 pointer-events-none md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.58) 0%, rgba(10,10,10,0.42) 38%, rgba(10,10,10,0.62) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.84) 30%, rgba(10,10,10,0.52) 48%, rgba(10,10,10,0.16) 70%, rgba(10,10,10,0.04) 100%), linear-gradient(to top, rgba(10,10,10,0.48) 0%, rgba(10,10,10,0) 28%), linear-gradient(to bottom, rgba(10,10,10,0.50) 0%, rgba(10,10,10,0) 22%)",
        }}
      />
    </>
  );
}
