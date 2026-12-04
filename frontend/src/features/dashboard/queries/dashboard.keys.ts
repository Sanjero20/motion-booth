export const dashboardKeys = {
  all: ["dashboard"] as const,
  stats: () => [...dashboardKeys.all, "stats"] as const,
  events: (limit: number) => [...dashboardKeys.all, "events", limit] as const,
  recentSessions: (limit: number) =>
    [...dashboardKeys.all, "recent-sessions", limit] as const,
};
