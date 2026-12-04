import { useQuery } from "@tanstack/react-query";
import { dashboardKeys } from "../queries/dashboard.keys";
import { dashboardApi } from "../services/dashboard.api";

function useDashboardEvents(limit = 5) {
  return useQuery({
    queryKey: dashboardKeys.events(limit),
    queryFn: () => dashboardApi.getEvents(limit),
  });
}

export default useDashboardEvents;
