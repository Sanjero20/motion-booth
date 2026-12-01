import { useMutation, useQueryClient } from "@tanstack/react-query";
import { eventOutputsApi } from "../services/eventsOutput.api";
import { eventOutputKeys } from "../queries/eventsOutput.keys";
import { toast } from "@/components/ui/toast";

interface DeleteEventOutputParams {
  eventId: string;
  outputId: string;
}

function useDeleteEventOutput() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ eventId, outputId }: DeleteEventOutputParams) =>
      eventOutputsApi.delete(eventId, outputId),

    onSuccess: (_, { eventId }) => {
      queryClient.invalidateQueries({
        queryKey: eventOutputKeys.list(eventId),
      });

      toast.add({
        type: "success",
        description: "Output deleted successfully!",
      });
    },

    onError: () => {
      toast.add({
        type: "error",
        description: "Failed to delete output. Please try again.",
      });
    },
  });
}

export default useDeleteEventOutput;
