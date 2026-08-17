using FamilyBudget.Application.DTOs.Dashboard;
using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Services;

public class DashboardService
{
    private readonly IIncomeRepository _incomeRepository;
    private readonly IExpenseRepository _expenseRepository;
    private readonly ITrendService _trendService;

    public DashboardService(IIncomeRepository incomeRepository, IExpenseRepository expenseRepository, ITrendService trendService)
    {
        _incomeRepository = incomeRepository;
        _expenseRepository = expenseRepository;
        _trendService = trendService;
    }

    public async Task<DashboardDto> GetDashboardAsync(Guid userId, int month, int year)
    {
        var incomes = await _incomeRepository.GetByUserIdAsync(userId);
        var expenses = await _expenseRepository.GetByUserIdAsync(userId);

        decimal totalIncome = incomes
            .Where(i => i.Date.Month == month && i.Date.Year == year)
            .Sum(i => i.Amount);

        decimal totalExpense = expenses
            .Where(e => e.Date.Month == month && e.Date.Year == year)
            .Sum(e => e.Amount);

        decimal remainingBalance = totalIncome - totalExpense;

        var trends = await _trendService.GetSpendingTrendsAsync(userId);
        var warnings = await _trendService.GetFinancialWarningsAsync(userId);

        return new DashboardDto
        {
            TotalIncome = totalIncome,
            TotalExpense = totalExpense,
            RemainingBalance = remainingBalance,
            Month = month,
            Year = year,
            Trends = trends,
            Warnings = warnings
        };
    }
}