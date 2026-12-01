import { useState } from "react";
import { useParams } from "react-router";

import PageHeading from "@/components/shared/PageHeading";

import useEventOutputs from "@/features/event-outputs/hooks/useEventOutputs";
import OutputPreview from "@/features/event-outputs/components/OutputPreview";
import { Separator } from "@/components/ui/separator";
import { useEvent } from "@/features/events/hooks/useEvent";
import useDeleteEventOutput from "@/features/event-outputs/hooks/useDeleteEventOutput";
import type { EventOutput } from "@/features/event-outputs/types/eventOutput";
import DeleteConfirmationDialog from "@/components/shared/dialog/DeleteConfirmationDialog";

function EventGalleryPage() {
  const { eventId } = useParams();

  const [hoveredOutputId, setHoveredOutputId] = useState<string | null>(null);
  const [selectedOutput, setSelectedOutput] = useState<EventOutput | null>(
    null,
  );

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const { data: event, isLoading: isEventLoading } = useEvent(eventId ?? "");
  const { data: outputs, isLoading } = useEventOutputs(eventId ?? "");
  const deleteOutput = useDeleteEventOutput();

  const handleDelete = () => {
    if (!selectedOutput || !eventId) return;

    deleteOutput.mutate(
      {
        eventId,
        outputId: selectedOutput.id,
      },
      {
        onSuccess: () => {
          setIsDeleteDialogOpen(false);
          setSelectedOutput(null);
        },
      },
    );
  };

  if (isLoading || isEventLoading) return <>Loading...</>;

  const aspectRatio =
    event?.template.layout.width && event?.template.layout.height
      ? event.template.layout.width / event.template.layout.height
      : 3 / 2;

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Event Gallery"
        title={event?.name ?? ""}
        description="Browse and download photos and videos captured during this event."
        backTo={`/events/${eventId}`}
      />

      <Separator />

      {!outputs?.length ? (
        <div className="text-muted-foreground py-12 text-center">
          No outputs available yet.
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {outputs.map((output) => (
            <OutputPreview
              key={output.id}
              output={output}
              aspectRatio={aspectRatio}
              isHovered={hoveredOutputId === output.id}
              onHover={() => setHoveredOutputId(output.id)}
              onLeave={() => setHoveredOutputId(null)}
              onDelete={() => {
                setSelectedOutput(output);
                setIsDeleteDialogOpen(true);
              }}
            />
          ))}
        </section>
      )}

      <DeleteConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Output?"
        description="Are you sure you want to delete this output? This will permanently remove its photo and video."
        confirmLabel="Delete Output"
        isDeleting={deleteOutput.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}

export default EventGalleryPage;
