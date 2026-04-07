import { MusicForm } from "@/components/MusicForm";

export default function page() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10" style={{ backgroundColor: "#000000" }}>
      <div className="w-full max-w-sm md:max-w-4xl">
        <MusicForm />
      </div>
    </div>
  );
}
