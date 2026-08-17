namespace FamilyBudget.Application.DTOs.Dashboard;

using System.Collections.Generic;

public class DashboardDto
{
    public decimal TotalIncome { get; init; }
    public decimal TotalExpense { get; init; }
    public decimal RemainingBalance { get; init; }
    public int Month { get; init; }
    public int Year { get; init; }
    public List<SpendingTrendDto> Trends { get; init; } = new List<SpendingTrendDto>();
    public List<FinancialWarningDto> Warnings { get; init; } = new List<FinancialWarningDto>();
}