"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { PlayingAnimation } from "@/app/_components/Lottie";
import TrackSingles from "@/app/_components/TrackSingles";
import { Player } from "@/components/Player";
import { useTrack } from "@/app/_store/TrackContext";

const GENERATE_URL = process.env.NEXT_PUBLIC_GENERATE_URL;

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function MusicForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { currentTrack } = useTrack();
  const [title, setTitle] = useState("");
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsGenerating(true);
    try {
      if (!GENERATE_URL) {
        throw new Error("Environment variable");
      }
      const res = await fetch(GENERATE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      if (!res.ok) throw new Error(`Generation failed: ${res.status}`);
      const { audio_base64 } = await res.json();
      const saveRes = await fetch(`${API_URL}/tracks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          prompt,
          base64_data: audio_base64,
          status: "completed",
        }),
      });
      if (!saveRes.ok)
        throw new Error(`Failed to save track: ${saveRes.status}`);
      setTitle("");
      setPrompt("");
      setRefreshKey((k) => k + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2 h-[540px]">
          <div className="flex flex-col p-6 md:p-8 overflow-y-auto">
            <form onSubmit={handleSubmit}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="title">Title</FieldLabel>
                  <Input
                    id="title"
                    type="text"
                    placeholder="Enter Track Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    disabled={isGenerating}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="description">Description</FieldLabel>
                  <Input
                    id="description"
                    type="text"
                    placeholder="Enter Track Description"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    required
                    disabled={isGenerating}
                  />
                </Field>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <Field>
                  <Button type="submit" disabled={isGenerating}>
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      "Generate"
                    )}
                  </Button>
                </Field>
              </FieldGroup>
            </form>
            <FieldSeparator className="mt-6 *:data-[slot=field-separator-content]:bg-card">
              Your Tracks
            </FieldSeparator>
            <div className="flex-1 flex items-center">
              <TrackSingles key={refreshKey} />
            </div>
          </div>
          <div className="relative hidden bg-muted md:flex flex-col items-center justify-center gap-4 p-6">
            {currentTrack && (
              <p className="text-sm font-medium text-muted-foreground truncate max-w-[200px]">
                {currentTrack.title ?? "Untitled"}
              </p>
            )}
            <div className="w-64">
              <PlayingAnimation />
            </div>
            <Player />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
