using FamilyBudget.Application.DTOs.Dashboard;
using FamilyBudget.Application.Interfaces;

namespace FamilyBudget.Application.Services;

public class DashboardService
{
    private readonly IIncomeRepository _incomeRepository;
    private readonly IExpenseRepository _expenseRepository;
    private readonly ICategoryRepository _categoryRepository;
    private readonly ITrendService _trendService;

    public DashboardService(
        IIncomeRepository incomeRepository,
        IExpenseRepository expenseRepository,
        ICategoryRepository categoryRepository,
        ITrendService trendService)
    {
        _incomeRepository = incomeRepository;
        _expenseRepository = expenseRepository;
        _categoryRepository = categoryRepository;
        _trendService = trendService;
    }

    public async Task<DashboardDto> GetDashboardAsync(
        Guid userId,
        int month,
        int year)
    {
        var incomes = await _incomeRepository.GetByUserIdAsync(userId);
        var expenses = await _expenseRepository.GetByUserIdAsync(userId);
        var categories = await _categoryRepository.GetByUserIdAsync(userId);

        decimal totalIncome = incomes
            .Where(i => i.Date.Month == month && i.Date.Year == year)
            .Sum(i => i.Amount);

        var monthlyExpenses = expenses
            .Where(e => e.Date.Month == month && e.Date.Year == year)
            .ToList();

        decimal totalExpense = monthlyExpenses.Sum(e => e.Amount);

        decimal remainingBalance = totalIncome - totalExpense;

        // Kategori bazlı harcama dağılımı
        var categorySpending = monthlyExpenses
            .Where(e => e.CategoryId.HasValue)
            .GroupBy(e => e.CategoryId!.Value)
            .Select(group =>
            {
                var category = categories.FirstOrDefault(
                    c => c.Id == group.Key);

                var amount = group.Sum(e => e.Amount);

                var percentage = totalExpense > 0
                    ? (amount / totalExpense) * 100
                    : 0;

                return new CategorySpendingDto
                {
                    CategoryId = group.Key,
                    CategoryName = category?.Name ?? "Diğer",
                    Amount = amount,
                    Percentage = percentage
                };
            })
            .OrderByDescending(x => x.Amount)
            .ToList();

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
            Warnings = warnings,
            CategorySpending = categorySpending
        };
    }
}