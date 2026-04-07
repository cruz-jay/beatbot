"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTrack } from "@/app/_store/TrackContext";
import { Button } from "@/components/ui/button";

export function Player() {
  const { currentTrack } = useTrack();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioSrc = currentTrack
    ? (currentTrack.blob_url ??
       currentTrack.mp3_url ??
       (currentTrack.base64_data
         ? `data:audio/wav;base64,${currentTrack.base64_data}`
         : null))
    : null;

  // Auto-play when track changes
  useEffect(() => {
    if (!audioRef.current || !audioSrc) return;
    audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
  }, [audioSrc, currentTrack?.id]);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  }

  if (!currentTrack || !audioSrc) return null;

  return (
    <>
      <audio
        ref={audioRef}
        key={currentTrack.id}
        src={audioSrc}
        onEnded={() => setIsPlaying(false)}
      />
      <Button
        onClick={toggle}
        size="icon"
        variant="secondary"
        className="rounded-full w-12 h-12">
        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
      </Button>
    </>
  );
}
