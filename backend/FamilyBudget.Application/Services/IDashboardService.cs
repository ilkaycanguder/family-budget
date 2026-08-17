using FamilyBudget.Application.DTOs.Dashboard;

namespace FamilyBudget.Application.Services;

public interface IDashboardService
{
    Task<DashboardDto> GetDashboardAsync(Guid userId, int month, int year);
}