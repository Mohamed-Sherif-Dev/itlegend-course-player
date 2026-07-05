"use client";

import { Maximize2, Play, Rows3 } from "lucide-react";
import { useVideoPlayer } from "@/hooks/useVideoPlayer";

interface VideoPlayerProps {
  videoUrl: string;
  posterUrl: string;
  title: string;
  isWide: boolean;
  onToggleWide: () => void;
}

export function VideoPlayer({
  videoUrl,
  posterUrl,
  title,
  isWide,
  onToggleWide,
}: VideoPlayerProps) {
  const {
    containerRef,
    videoRef,
    isPlaying,
    isSticky,
    togglePlay,
    enterFullscreen,
  } = useVideoPlayer();

  return (
    <div
      ref={containerRef}
      className={[
        "relative aspect-video w-full overflow-hidden rounded-xl bg-slate-900",
        isSticky
          ? "fixed top-0 left-0 right-0 z-40 aspect-[16/8] rounded-none md:static md:rounded-xl md:aspect-video"
          : "",
      ].join(" ")}
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        poster={posterUrl}
        src={videoUrl}
        playsInline
        aria-label={title}
      />

      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title}`}
          className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-rose-500 shadow-lg">
            <Play size={24} fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}

      <div className="absolute bottom-3 right-3 flex gap-2">
        <button
          type="button"
          onClick={onToggleWide}
          aria-label={
            isWide ? "Switch to normal width" : "Switch to wide layout"
          }
          aria-pressed={isWide}
          className="hidden rounded-md bg-black/50 p-2 text-white hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 md:inline-flex"
        >
          <Rows3 size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={enterFullscreen}
          aria-label="Enter fullscreen"
          className="rounded-md bg-black/50 p-2 text-white hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <Maximize2 size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
