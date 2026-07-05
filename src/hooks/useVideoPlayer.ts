"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseVideoPlayerOptions {

  stickyThreshold?: number;
}

export function useVideoPlayer({ stickyThreshold = 0 }: UseVideoPlayerOptions = {}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const enterFullscreen = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    if (document.fullscreenElement) return;
    if (container.requestFullscreen) {
      container.requestFullscreen().catch(() => {

      });
    }
  }, []);


  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const handleScroll = () => {
      if (!mobileQuery.matches) {
        setIsSticky(false);
        return;
      }
      const { top } = container.getBoundingClientRect();
      setIsSticky(top <= stickyThreshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [stickyThreshold]);


  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const handleOrientationChange = () => {
      if (!mobileQuery.matches) return;
      const isLandscape = window.matchMedia("(orientation: landscape)").matches;
      if (!isLandscape) return;

      const container = containerRef.current;
      if (!container) return;
      const { top, bottom } = container.getBoundingClientRect();
      const isPlayerOnScreen = top < window.innerHeight && bottom > 0;
      if (isPlayerOnScreen) {
        enterFullscreen();
      }
    };

    window.addEventListener("orientationchange", handleOrientationChange);
    return () => window.removeEventListener("orientationchange", handleOrientationChange);
  }, [enterFullscreen]);

  return {
    containerRef,
    videoRef,
    isPlaying,
    isSticky,
    togglePlay,
    enterFullscreen,
  };
}
