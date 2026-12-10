import { useQuery } from "@tanstack/react-query";

import { eventKeys } from "../queries/events.keys";
import { eventsApi } from "../services/events.api";

export type EventStatus = "ongoing" | "upcoming" | "completed";

export function useEvents(status?: EventStatus, search?: string) {
  return useQuery({
    queryKey: eventKeys.list(status, search),
    queryFn: () => eventsApi.getAll(status, search),
  });
}
