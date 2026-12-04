namespace MotionBooth.Api.DTOs.Dashboard;

public class DashboardStatsResponse
{
    public int TotalEvents { get; set; }
    public int ActiveEvents { get; set; }
    public int TotalSessions { get; set; }
    public int CompletedEvents { get; set; }
}
