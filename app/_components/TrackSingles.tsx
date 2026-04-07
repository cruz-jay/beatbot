"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { ListMusic, Loader2 } from "lucide-react";
import type { Track } from "@/lib/api/tracks";
import { useTrack } from "@/app/_store/TrackContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function TrackSingles() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { setCurrentTrack } = useTrack();

  useEffect(() => {
    fetch(`${API_URL}/tracks`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch tracks: ${res.status}`);
        return res.json() as Promise<Track[]>;
      })
      .then(setTracks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (loading)
    return (
      <div className="flex items-center justify-center w-full pt-4">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  if (tracks.length === 0)
    return <p className="text-sm text-muted-foreground">No tracks found.</p>;

  return (
    <div className="flex flex-row flex-wrap gap-5 pt-8">
      {tracks.map((track: Track) => (
        <HoverCard key={track.id} openDelay={10} closeDelay={100}>
          <HoverCardTrigger asChild>
            <Button
              variant="outline"
              className="w-10 h-10 rounded-full p-0 text-sm font-semibold"
              onClick={() => setCurrentTrack(track)}>
              <ListMusic />
            </Button>
          </HoverCardTrigger>
          <HoverCardContent className="w-64">
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">
                {track.title ?? "Untitled"}
              </h4>
              {track.prompt && (
                <p className="text-sm text-muted-foreground">
                  Prompt: {track.prompt}
                </p>
              )}
              {track.mp3_url && <audio src={track.mp3_url} preload="auto" />}
              <time className="text-xs text-muted-foreground">
                {new Date(track.created_at).toLocaleDateString()}
              </time>
            </div>
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  );
}
