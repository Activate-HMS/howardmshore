"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, Pause, Play, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

type MediaInterviewPlayerProps = {
  src: string;
  title?: string;
  subtitle?: string;
  className?: string;
};

export function MediaInterviewPlayer({
  src,
  title = "Latest podcast interview",
  subtitle,
  className,
}: MediaInterviewPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const syncTime = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    setCurrent(el.currentTime);
    if (Number.isFinite(el.duration)) setDuration(el.duration);
  }, []);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onLoaded = () => {
      if (Number.isFinite(el.duration)) setDuration(el.duration);
    };

    el.addEventListener("timeupdate", syncTime);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("loadedmetadata", onLoaded);
    el.addEventListener("durationchange", onLoaded);

    return () => {
      el.removeEventListener("timeupdate", syncTime);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("loadedmetadata", onLoaded);
      el.removeEventListener("durationchange", onLoaded);
    };
  }, [syncTime]);

  function togglePlay() {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) void el.play();
    else el.pause();
  }

  function onSeek(value: number) {
    const el = audioRef.current;
    if (!el || !duration) return;
    el.currentTime = (value / 100) * duration;
    setCurrent(el.currentTime);
  }

  function onVolumeChange(value: number) {
    const el = audioRef.current;
    const v = value / 100;
    setVolume(v);
    if (el) el.volume = v;
  }

  const progress = duration > 0 ? (current / duration) * 100 : 0;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary to-[#063846] text-white shadow-lg",
        className,
      )}
    >
      <audio ref={audioRef} src={src} preload="metadata" className="hidden">
        <track kind="captions" />
      </audio>

      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
        <h2 className="text-left text-xl font-bold leading-snug sm:max-w-xs sm:text-2xl">{title}</h2>

        <div className="flex min-w-0 flex-1 items-center gap-4">
          <button
            type="button"
            onClick={togglePlay}
            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-md transition-transform hover:scale-105 hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label={playing ? "Pause interview" : "Play interview"}
          >
            {playing ? <Pause className="size-6 fill-current" /> : <Play className="ml-0.5 size-6 fill-current" />}
          </button>

          <PlayerControls
            progress={progress}
            current={current}
            duration={duration}
            onSeek={onSeek}
            onVolumeChange={onVolumeChange}
            volume={volume}
          />
        </div>
      </div>

      {subtitle && (
        <p className="border-t border-white/15 px-6 py-3 text-sm text-white/85 sm:px-8">{subtitle}</p>
      )}
    </div>
  );
}

function PlayerControls({
  progress,
  current,
  duration,
  onSeek,
  onVolumeChange,
  volume,
}: {
  progress: number;
  current: number;
  duration: number;
  onSeek: (v: number) => void;
  onVolumeChange: (v: number) => void;
  volume: number;
}) {
  return (
    <div className="min-w-0 flex-1 space-y-2">
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={progress}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="media-player-range h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/25 accent-accent"
          aria-label="Playback position"
        />
      </div>
      <div className="flex items-center justify-between gap-3 text-xs text-white/90 tabular-nums sm:text-sm">
        <span>
          {formatTime(current)} / {formatTime(duration)}
        </span>
        <div className="flex items-center gap-2">
          <Mic className="size-3.5 shrink-0 text-accent" aria-hidden />
          <Volume2 className="size-4 shrink-0 opacity-80" aria-hidden />
          <input
            type="range"
            min={0}
            max={100}
            value={volume * 100}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            className="media-player-range h-1 w-16 cursor-pointer appearance-none rounded-full bg-white/25 accent-accent sm:w-20"
            aria-label="Volume"
          />
        </div>
      </div>
    </div>
  );
}