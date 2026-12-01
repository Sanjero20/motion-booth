import { useQuery } from "@tanstack/react-query";
import { eventOutputKeys } from "../queries/eventsOutput.keys";
import { eventOutputsApi } from "../services/eventsOutput.api";

export default function useEventOutputs(eventId: string) {
  return useQuery({
    queryKey: eventOutputKeys.list(eventId),
    queryFn: () => eventOutputsApi.getAll(eventId),
    enabled: !!eventId,
  });
}
