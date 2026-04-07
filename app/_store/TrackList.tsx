"use client";

import type { Track } from "@/lib/api/tracks";
import { useTrack } from "./TrackContext";

export function TrackList({ tracks }: { tracks: Track[] }) {
  const { currentTrack, setCurrentTrack } = useTrack();

  return (
    <ul>
      {tracks.map((track) => (
        <li key={track.id}>
          <button
            onClick={() => setCurrentTrack(track)}
            style={{
              fontWeight: currentTrack?.id === track.id ? "bold" : "normal",
            }}>
            {track.title ?? "Untitled"} -- {track.status}
          </button>
        </li>
      ))}
    </ul>
  );
}
