import api from "@/lib/api/client";

import type { DashboardStats } from "../types/dashboard";
import type { EventOutput } from "@/features/event-outputs/types/eventOutput";
import type { EventListItem } from "@/features/events/types/event";

export const dashboardApi = {
  getStats: async (): Promise<DashboardStats> => {
    const { data } = await api.get<DashboardStats>("/dashboard/stats");
    return data;
  },

  getEvents: async (limit = 5): Promise<EventListItem[]> => {
    const { data } = await api.get<EventListItem[]>("/dashboard/events", {
      params: { limit },
    });

    return data;
  },

  getRecentSessions: async (limit = 5): Promise<EventOutput[]> => {
    const { data } = await api.get<EventOutput[]>(
      "/dashboard/recent-sessions",
      {
        params: { limit },
      },
    );

    return data;
  },
};
