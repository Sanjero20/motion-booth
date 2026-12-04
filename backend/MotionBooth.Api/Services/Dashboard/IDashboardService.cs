using MotionBooth.Api.DTOs.Events;

public interface IDashboardService
{
    Task<IEnumerable<EventListResponse>> GetEventsAsync(
        string userId,
        int limit = 5
    );
}
