using FamilyBudget.Application.DTOs.Dashboard;
using FamilyBudget.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FamilyBudget.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class DashboardController : BaseApiController
{
    private readonly DashboardService _dashboardService;

    public DashboardController(DashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    [HttpGet]
    public async Task<ActionResult<DashboardDto>> GetDashboardAsync(int month, int year)
    {
        var userId = GetUserId();
        var dashboardDto = await _dashboardService.GetDashboardAsync(userId, month, year);
        return Ok(dashboardDto);
    }
}