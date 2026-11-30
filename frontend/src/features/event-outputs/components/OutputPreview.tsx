import { resolveMediaUrl } from "@/lib/api/resolveMediaUrl";
import { useRef } from "react";

interface Props {
  output: {
    id: string;
    imageUrl: string;
    videoUrl: string;
  };
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function OutputPreview({ output, isHovered, onHover, onLeave }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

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

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-lg"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={resolveMediaUrl(output.imageUrl)}
        alt="Output"
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ease-in-out ${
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
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ease-in-out ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export default OutputPreview;
