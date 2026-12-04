import { useQuery } from "@tanstack/react-query";
import { dashboardKeys } from "../queries/dashboard.keys";
import { dashboardApi } from "../services/dashboard.api";

function useRecentSessions(limit = 4) {
  return useQuery({
    queryKey: dashboardKeys.recentSessions(limit),
    queryFn: () => dashboardApi.getRecentSessions(limit),
  });
}

export default useRecentSessions;
