namespace FamilyBudget.Application.DTOs.Dashboard;

public class SpendingTrendDto
{
    public Guid CategoryId { get; init; }
    public string CategoryName { get; init; } = string.Empty;
    public decimal Month1Amount { get; init; } // 3 months ago
    public decimal Month2Amount { get; init; } // 2 months ago
    public decimal Month3Amount { get; init; } // last month
    public decimal PercentageChange { get; init; } // change from Month1 to Month3
    public bool IsIncreasing { get; init; }
}