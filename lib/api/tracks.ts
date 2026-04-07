// lib/api/tracks.ts

const API_BASE =
  process.env.API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

export interface Track {
  id: number;
  title: string | null;
  prompt: string | null;
  mp3_url: string | null;
  base64_data: string | null;
  status: string;
  failure_reason: string | null;
  blob_url: string | null;
  created_at: string;
}

export interface TrackCreate {
  title?: string | null;
  prompt?: string | null;
  mp3_url?: string | null;
  base64_data?: string | null;
  status: string;
  failure_reason?: string | null;
  blob_url?: string | null;
}

export interface TrackUpdate {
  title?: string | null;
  prompt?: string | null;
  mp3_url?: string | null;
  base64_data?: string | null;
  status?: string | null;
  failure_reason?: string | null;
  blob_url?: string | null;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API error ${res.status}: ${body}`);
  }
  return res.json() as Promise<T>;
}

export async function getTracks(): Promise<Track[]> {
  const res = await fetch(`${API_BASE}/tracks`);
  return handleResponse<Track[]>(res);
}

export async function getTrack(trackId: number): Promise<Track> {
  const res = await fetch(`${API_BASE}/tracks/${trackId}`);
  return handleResponse<Track>(res);
}

export async function createTrack(data: TrackCreate): Promise<Track> {
  const res = await fetch(`${API_BASE}/tracks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse<Track>(res);
}

export async function updateTrack(
  trackId: number,
  data: TrackUpdate,
): Promise<Track> {
  const res = await fetch(`${API_BASE}/tracks/${trackId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse<Track>(res);
}

export async function deleteTrack(trackId: number): Promise<void> {
  const res = await fetch(`${API_BASE}/tracks/${trackId}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API error ${res.status}: ${body}`);
  }
}
