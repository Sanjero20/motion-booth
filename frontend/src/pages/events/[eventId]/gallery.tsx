import { useState } from "react";
import { useParams } from "react-router";

import useEventOutputs from "@/features/event-outputs/hooks/useEventOutputs";
import OutputPreview from "@/features/event-outputs/components/OutputPreview";

function EventGalleryPage() {
  const { eventId } = useParams();

  const [hoveredOutputId, setHoveredOutputId] = useState<string | null>(null);

  const { data: outputs, isLoading } = useEventOutputs(eventId ?? "");

  if (isLoading) return <>Loading...</>;

  if (!outputs?.length) return <>No outputs</>;

  return (
    <div className="grid grid-cols-3 gap-4">
      {outputs.map((output) => {
        const isHovered = hoveredOutputId === output.id;

        return (
          <div className="bg-muted h-64 p-4">
            <OutputPreview
              key={output.id}
              output={output}
              isHovered={isHovered}
              onHover={() => setHoveredOutputId(output.id)}
              onLeave={() => setHoveredOutputId(null)}
            />
          </div>
        );
      })}
    </div>
  );
}

export default EventGalleryPage;
