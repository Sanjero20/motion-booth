using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using MotionBooth.Api.Data;
using MotionBooth.Api.DTOs.Dashboard;
using MotionBooth.Api.DTOs.Events;
using MotionBooth.Api.Models;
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
        int limit = 5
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

    public async Task<IEnumerable<EventOutputResponse>> GetRecentSessionsAsync(
        string userId,
        int limit = 5
    )
    {
        return await _dbContext
            .EventOutputs.AsNoTracking()
            .Where(o => o.Event.UserId == userId)
            .OrderByDescending(o => o.CreatedAt)
            .Take(Math.Clamp(limit, 1, 5))
            .Select(o => new EventOutputResponse
            {
                Id = o.Id,
                EventId = o.EventId,
                ImageUrl = $"/outputs/{o.Id}/image",
                VideoUrl = $"/outputs/{o.Id}/video",
                CreatedAt = o.CreatedAt,
            })
            .ToListAsync();
    }
}
