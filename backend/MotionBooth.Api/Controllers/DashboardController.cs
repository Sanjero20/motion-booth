using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MotionBooth.Api.Data;
using MotionBooth.Api.DTOs.Events;
using MotionBooth.Api.Services.Storage;

namespace MotionBooth.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/dashboard")]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _dashboardService;

    public DashboardController(IDashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    private string GetUserId()
    {
        return User.FindFirstValue(ClaimTypes.NameIdentifier)!;
    }

    // GET /stats

    // GET Ongoing and Upcoming events
    [HttpGet("events")]
    public async Task<ActionResult<IEnumerable<EventListResponse>>> GetEvents(
        [FromQuery] int limit = 5
    )
    {
        var events = await _dashboardService.GetEventsAsync(GetUserId(), limit);

        return Ok(events);
    }

    // GET Recent sessions
}
