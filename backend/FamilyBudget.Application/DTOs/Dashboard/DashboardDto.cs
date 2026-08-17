namespace FamilyBudget.Application.DTOs.Dashboard;

using System.Collections.Generic;

public class DashboardDto
{
    public decimal TotalIncome { get; init; }
    public decimal TotalExpense { get; init; }
    public decimal RemainingBalance { get; init; }
    public int Month { get; init; }
    public int Year { get; init; }

    public List<SpendingTrendDto> Trends { get; init; } = new();
    public List<FinancialWarningDto> Warnings { get; init; } = new();

    public List<CategorySpendingDto> CategorySpending { get; init; } = new();
}

public class CategorySpendingDto
{
    public Guid CategoryId { get; init; }
    public string CategoryName { get; init; } = string.Empty;
    public decimal Amount { get; init; }
    public decimal Percentage { get; init; }
}