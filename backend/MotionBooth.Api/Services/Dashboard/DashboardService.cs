using Microsoft.EntityFrameworkCore;
using MotionBooth.Api.Data;
using MotionBooth.Api.DTOs.Dashboard;
using MotionBooth.Api.DTOs.Events;
using MotionBooth.Api.Services.Storage;

namespace MotionBooth.Api.Services.Dashboard;

public class DashboardService : IDashboardService
{
    private readonly MotionBoothDbContext _dbContext;
    private readonly IFileStorageService _fileStorage;

    public DashboardService(
        MotionBoothDbContext dbContext,
        IFileStorageService fileStorage
    )
    {
        _dbContext = dbContext;
        _fileStorage = fileStorage;
    }

    public async Task<DashboardStatsResponse> GetStatsAsync(string userId)
    {
        var today = DateOnly.FromDateTime(DateTime.Now);

        var events = _dbContext.Events.Where(e => e.UserId == userId);

        var stats = new DashboardStatsResponse
        {
            TotalEvents = await events.CountAsync(),
            ActiveEvents = await events.CountAsync(e => e.EventDate == today),
            TotalSessions = await _dbContext.EventOutputs.CountAsync(o =>
                o.Event.UserId == userId
            ),
            CompletedEvents = await events.CountAsync(e => e.EventDate < today),
        };

        return stats;
    }

    public async Task<IEnumerable<EventListResponse>> GetEventsAsync(
        string userId,
        int limit
    )
    {
        var today = DateOnly.FromDateTime(DateTime.Now);

        var events = await _dbContext
            .Events.AsNoTracking()
            .Where(e => e.UserId == userId && e.EventDate >= today)
            .OrderBy(e => e.EventDate)
            .Take(Math.Clamp(limit, 1, 5))
            .Select(e => new EventListResponse
            {
                Id = e.Id,
                Name = e.Name,
                EventDate = e.EventDate,
                CreatedAt = e.CreatedAt,
            })
            .ToListAsync();

        return events;
    }
}
