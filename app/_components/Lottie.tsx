"use client";
import loading from "@/app/_assets/loading.json";
import music from "@/app/_assets/music.json";
import Lottie from "lottie-react";

export function MusicAnimation() {
  return <Lottie animationData={music} loop={true} />;
}

export function PlayingAnimation() {
  return <Lottie animationData={loading} loop={true} />;
}
