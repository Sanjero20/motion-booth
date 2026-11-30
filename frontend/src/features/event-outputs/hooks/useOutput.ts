import { useQuery } from "@tanstack/react-query";
import { eventOutputKeys } from "../queries/eventsOutput.keys";
import { eventOutputsApi } from "../services/eventsOutput.api";

export default function useOutput(outputId?: string) {
  return useQuery({
    queryKey: eventOutputKeys.detail(outputId ?? ""),
    queryFn: () => eventOutputsApi.getById(outputId!),
    enabled: !!outputId,
  });
}
