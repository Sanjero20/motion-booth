import { useCallback, useRef, useState } from "react";

import { downloadBlob } from "../services/downloadBlob";

import type { EventOutput } from "@/features/event-outputs/types/eventOutput";
import { eventOutputsApi } from "@/features/event-outputs/services/eventsOutput.api";

export type EventOutputStatus =
  "idle" | "generating" | "uploading" | "saved" | "failed";

interface Generators {
  generateImage: () => Promise<Blob>;
  generateVideo: () => Promise<Blob>;
}

export default function useEventOutput(eventId: string) {
  const [status, setStatus] = useState<EventOutputStatus>("idle");
  const [output, setOutput] = useState<EventOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasGeneratedFiles, setHasGeneratedFiles] = useState(false);

  const imageRef = useRef<Blob | null>(null);
  const videoRef = useRef<Blob | null>(null);

  const isProcessing = useRef(false);
  const isSaved = useRef(false);

  const downloadImage = useCallback(() => {
    if (!imageRef.current) return;

    downloadBlob(imageRef.current, "output.png");
  }, []);

  const downloadVideo = useCallback(() => {
    if (!videoRef.current) return;

    downloadBlob(videoRef.current, "output.mp4");
  }, []);

  const uploadOutput = useCallback(
    async (image: Blob, video: Blob): Promise<boolean> => {
      setStatus("uploading");
      setError(null);

      try {
        const result = await eventOutputsApi.create(eventId, {
          image,
          video,
        });

        setOutput(result);
        setStatus("saved");
        isSaved.current = true;

        return true;
      } catch (error) {
        setStatus("failed");
        setError(
          error instanceof Error
            ? error.message
            : "Failed to save the event output.",
        );

        return false;
      }
    },
    [eventId],
  );

  const generateAndSave = useCallback(
    async ({ generateImage, generateVideo }: Generators) => {
      if (isProcessing.current || isSaved.current) return;

      isProcessing.current = true;
      setStatus("generating");
      setError(null);

      try {
        const [image, video] = await Promise.all([
          generateImage(),
          generateVideo(),
        ]);

        imageRef.current = image;
        videoRef.current = video;

        setHasGeneratedFiles(true);

        await uploadOutput(image, video);
      } catch (error) {
        setStatus("failed");
        setError(
          error instanceof Error
            ? error.message
            : "Failed to generate the event output.",
        );
      } finally {
        isProcessing.current = false;
      }
    },
    [uploadOutput],
  );

  const retryUpload = useCallback(
    async (generators?: Generators) => {
      if (isProcessing.current || isSaved.current) return;

      isProcessing.current = true;

      try {
        if (!imageRef.current || !videoRef.current) {
          if (!generators) return;

          setStatus("generating");
          setError(null);

          const [image, video] = await Promise.all([
            generators.generateImage(),
            generators.generateVideo(),
          ]);

          imageRef.current = image;
          videoRef.current = video;

          setHasGeneratedFiles(true);
        }

        await uploadOutput(imageRef.current, videoRef.current);
      } catch (error) {
        setStatus("failed");
        setError(
          error instanceof Error
            ? error.message
            : "Failed to retry the event output.",
        );
      } finally {
        isProcessing.current = false;
      }
    },
    [uploadOutput],
  );

  return {
    generateAndSave,
    retryUpload,
    downloadImage,
    downloadVideo,
    hasGeneratedFiles,
    status,
    output,
    error,
  };
}
