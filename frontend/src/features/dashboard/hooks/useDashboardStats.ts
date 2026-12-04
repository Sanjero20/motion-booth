import { useQuery } from "@tanstack/react-query";

import { dashboardKeys } from "../queries/dashboard.keys";
import { dashboardApi } from "../services/dashboard.api";

const useDashboardStats = () => {
  return useQuery({
    queryKey: dashboardKeys.stats(),
    queryFn: dashboardApi.getStats,
  });
};

export default useDashboardStats;
