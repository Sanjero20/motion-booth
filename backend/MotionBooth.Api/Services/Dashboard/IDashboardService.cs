using MotionBooth.Api.DTOs.Dashboard;
using MotionBooth.Api.DTOs.Events;

public interface IDashboardService
{
    Task<DashboardStatsResponse> GetStatsAsync(string userId);

    Task<IEnumerable<EventListResponse>> GetEventsAsync(
        string userId,
        int limit = 5
    );

    Task<IEnumerable<EventOutputResponse>> GetRecentSessionsAsync(
        string userId,
        int limit = 5
    );
}
