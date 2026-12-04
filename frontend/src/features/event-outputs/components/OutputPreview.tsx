import { useRef, useState } from "react";

import { resolveMediaUrl } from "@/lib/api/resolveMediaUrl";
import { downloadBlob } from "@/features/booth/services/downloadBlob";

import { Image, Video, Loader2, MoreHorizontal, Trash2 } from "lucide-react";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { EventOutput } from "../types/eventOutput";

interface Props {
  output: EventOutput;
  aspectRatio: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onDelete?: () => void;
}

function OutputPreview({
  output,
  aspectRatio,
  isHovered,
  onHover,
  onLeave,
  onDelete,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [downloading, setDownloading] = useState<"image" | "video" | null>(
    null,
  );

  const handleMouseEnter = () => {
    onHover();
    videoRef.current?.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    onLeave();

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleDownload = async (type: "image" | "video") => {
    try {
      setDownloading(type);

      const url = resolveMediaUrl(
        type === "image" ? output.imageUrl : output.videoUrl,
      );

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to download output");
      }

      const blob = await response.blob();

      downloadBlob(
        blob,
        `output-${output.id}.${type === "image" ? "png" : "mp4"}`,
      );
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setDownloading(null);
    }
  };

  const createdAt = new Date(output.createdAt);

  return (
    <Card
      className="rounded-none rounded-b-lg p-0"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <CardContent className="p-0">
        {/* Preview */}
        <div
          className="bg-muted relative aspect-6/4 overflow-hidden"
          style={{ aspectRatio }}
        >
          <img
            src={resolveMediaUrl(output.imageUrl)}
            alt="Output"
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
              isHovered ? "opacity-0" : "opacity-100"
            }`}
          />

          <video
            ref={videoRef}
            src={resolveMediaUrl(output.videoUrl)}
            muted
            loop
            playsInline
            preload="metadata"
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* Meta Data and Actions */}
        <CardFooter className="mt-0 flex items-center justify-between gap-2 p-2">
          <div className="min-w-0">
            <p className="text-sm font-medium">
              {createdAt.toLocaleDateString()}
            </p>
            <p className="text-muted-foreground text-xs">
              {createdAt.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  size="icon-sm"
                  variant="ghost"
                  disabled={downloading !== null}
                >
                  {downloading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <MoreHorizontal />
                  )}
                </Button>
              }
            />

            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => handleDownload("image")}
                disabled={downloading !== null}
              >
                <Image />
                Download Photo
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => handleDownload("video")}
                disabled={downloading !== null}
              >
                <Video />
                Download Video
              </DropdownMenuItem>

              {onDelete && (
                <DropdownMenuItem variant="destructive" onClick={onDelete}>
                  <Trash2 />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </CardFooter>
      </CardContent>
    </Card>
  );
}

export default OutputPreview;
