import { useState } from "react";
import { useParams } from "react-router";
import {
  Download,
  Loader2,
  AlertCircle,
  Image as ImageIcon,
  Film,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { resolveMediaUrl } from "@/lib/api/resolveMediaUrl";
import useOutput from "@/features/event-outputs/hooks/useOutput";

function Output() {
  const { outputId } = useParams<{ outputId: string }>();

  const { data: output, isLoading, isError } = useOutput(outputId);

  const [downloadError, setDownloadError] = useState<string | null>(null);

  const downloadFile = async (url: string, filename: string) => {
    try {
      setDownloadError(null);

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to download file.");
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      setDownloadError("Failed to download your file. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="text-primary size-8 animate-spin" />
          <p className="text-muted-foreground text-sm">
            Preparing your memories...
          </p>
        </div>
      </main>
    );
  }

  if (isError || !output) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="flex max-w-sm flex-col items-center gap-3 text-center">
          <AlertCircle className="text-destructive size-10" />

          <h1 className="text-xl font-semibold">Output unavailable</h1>

          <p className="text-muted-foreground text-sm">
            We couldn't find this output. It may have been removed or the link
            may be invalid.
          </p>
        </div>
      </main>
    );
  }

  const imageUrl = resolveMediaUrl(output.imageUrl);
  const videoUrl = resolveMediaUrl(output.videoUrl);

  return (
    <main className="bg-background min-h-screen px-4 py-10">
      <div className="container mx-auto flex w-full flex-col gap-8">
        <header className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Your Photo Booth Memories
          </h1>

          <p className="text-muted-foreground mt-2">
            Your memories are ready! View and download your photo and video.
          </p>
        </header>

        <div className="flex gap-4">
          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <ImageIcon className="size-5" />
              <h2 className="text-lg font-semibold">Your photo</h2>
            </div>

            <div className="bg-muted overflow-hidden rounded-xl border">
              <img
                src={imageUrl}
                alt="Your photo booth output"
                className="h-auto w-full object-contain"
              />
            </div>

            <Button
              onClick={() =>
                void downloadFile(imageUrl, "photo-booth-output.png")
              }
              className="w-full"
            >
              <Download className="size-4" />
              Download photo
            </Button>
          </section>

          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Film className="size-5" />
              <h2 className="text-lg font-semibold">Your video</h2>
            </div>

            <video
              src={videoUrl}
              controls
              loop
              playsInline
              preload="metadata"
              className="w-full rounded-xl border bg-black"
            />

            <Button
              onClick={() =>
                void downloadFile(videoUrl, "photo-booth-output.mp4")
              }
              variant="outline"
              className="w-full"
            >
              <Download className="size-4" />
              Download video
            </Button>
          </section>

          {downloadError && (
            <p role="alert" className="text-destructive text-center text-sm">
              {downloadError}
            </p>
          )}
        </div>

        <footer className="text-muted-foreground border-t pt-6 text-center text-xs">
          Thank you for using Motion Booth!
        </footer>
      </div>
    </main>
  );
}

export default Output;
