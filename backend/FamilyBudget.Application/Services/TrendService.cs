using FamilyBudget.Application.DTOs.Dashboard;
using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace FamilyBudget.Application.Services;

public class TrendService : ITrendService
{
    private readonly IExpenseRepository _expenseRepository;
    private readonly IBillRepository _billRepository;
    private readonly ICategoryRepository _categoryRepository;

    public TrendService(IExpenseRepository expenseRepository, IBillRepository billRepository, ICategoryRepository categoryRepository)
    {
        _expenseRepository = expenseRepository;
        _billRepository = billRepository;
        _categoryRepository = categoryRepository;
    }

    public async Task<List<SpendingTrendDto>> GetSpendingTrendsAsync(Guid userId)
    {
        // Calculate date ranges for last 3 months using UTC
        var today = DateTime.UtcNow.Date;

        // month3 = bu ay
        var month3Start = new DateTime(today.Year, today.Month, 1, 0, 0, 0, DateTimeKind.Utc);
        var month3End = month3Start.AddMonths(1).AddTicks(-1);

        // month2 = geçen ay
        var month2Start = month3Start.AddMonths(-1);
        var month2End = month3Start.AddTicks(-1);

        // month1 = 2 ay önce
        var month1Start = month2Start.AddMonths(-1);
        var month1End = month2Start.AddTicks(-1);

        // Fetch expenses for each month
        var expensesMonth1 = await _expenseRepository.GetByUserIdAndDateRangeAsync(userId, month1Start, month1End);
        var expensesMonth2 = await _expenseRepository.GetByUserIdAndDateRangeAsync(userId, month2Start, month2End);
        var expensesMonth3 = await _expenseRepository.GetByUserIdAndDateRangeAsync(userId, month3Start, month3End);

        // Group expenses by CategoryId for each month
        var expensesByCategoryMonth1 = expensesMonth1
            .Where(e => e.CategoryId.HasValue)
            .GroupBy(e => e.CategoryId.Value)
            .ToDictionary(g => g.Key, g => g.Sum(e => e.Amount));

        var expensesByCategoryMonth2 = expensesMonth2
            .Where(e => e.CategoryId.HasValue)
            .GroupBy(e => e.CategoryId.Value)
            .ToDictionary(g => g.Key, g => g.Sum(e => e.Amount));

        var expensesByCategoryMonth3 = expensesMonth3
            .Where(e => e.CategoryId.HasValue)
            .GroupBy(e => e.CategoryId.Value)
            .ToDictionary(g => g.Key, g => g.Sum(e => e.Amount));

        // Get all category IDs that appear in at least 2 of the 3 months
        var allCategoryIds = new HashSet<Guid>();
        allCategoryIds.UnionWith(expensesByCategoryMonth1.Keys);
        allCategoryIds.UnionWith(expensesByCategoryMonth2.Keys);
        allCategoryIds.UnionWith(expensesByCategoryMonth3.Keys);

        var categoriesWithData = allCategoryIds
            .Where(id =>
                (expensesByCategoryMonth1.ContainsKey(id) ? 1 : 0) +
                (expensesByCategoryMonth2.ContainsKey(id) ? 1 : 0) +
                (expensesByCategoryMonth3.ContainsKey(id) ? 1 : 0) >= 2)
            .ToList();

        // Get category names for the IDs by fetching all categories for the user
        var userCategories = await _categoryRepository.GetByUserIdAsync(userId);
        var categoryDict = userCategories.ToDictionary(c => c.Id, c => c.Name);

        var trends = new List<SpendingTrendDto>();

        foreach (var categoryId in categoriesWithData)
        {
            var month1Amount = expensesByCategoryMonth1.TryGetValue(categoryId, out var m1) ? m1 : 0;
            var month2Amount = expensesByCategoryMonth2.TryGetValue(categoryId, out var m2) ? m2 : 0;
            var month3Amount = expensesByCategoryMonth3.TryGetValue(categoryId, out var m3) ? m3 : 0;

            // Only consider if we have data for month1 and month3 (to calculate change)
            if (month1Amount == 0 && month3Amount == 0)
                continue;

            // Calculate percentage change from month1 to month3
            decimal percentageChange = 0;
            if (month1Amount != 0)
            {
                percentageChange = ((month3Amount - month1Amount) / month1Amount) * 100;
            }
            // If month1Amount is 0, we leave percentageChange as 0 (will not meet the >=10 threshold)

            var isIncreasing = month3Amount > month1Amount;

            // Only include if there is a meaningful increase (>=10%)
            if (isIncreasing && percentageChange >= 10)
            {
                var categoryName = categoryDict.TryGetValue(categoryId, out var name) ? name : "Unknown";

                trends.Add(new SpendingTrendDto
                {
                    CategoryId = categoryId,
                    CategoryName = categoryName,
                    Month1Amount = month1Amount,
                    Month2Amount = month2Amount,
                    Month3Amount = month3Amount,
                    PercentageChange = percentageChange,
                    IsIncreasing = isIncreasing
                });
            }
        }

        return trends;
    }

    public async Task<List<FinancialWarningDto>> GetFinancialWarningsAsync(Guid userId)
    {
        var warnings = new List<FinancialWarningDto>();

        // Get spending increase warnings
        var trends = await GetSpendingTrendsAsync(userId);
        foreach (var trend in trends)
        {
            string severity;
            if (trend.PercentageChange >= 50)
                severity = "Critical";
            else if (trend.PercentageChange >= 20)
                severity = "Warning";
            else
                severity = "Info";

            var message = $"{trend.CategoryName} harcamanız son 3 ayda %{trend.PercentageChange:F1} arttı.";

            warnings.Add(new FinancialWarningDto
            {
                Type = "SpendingIncrease",
                Message = message,
                Severity = severity
            });
        }

        // Get bill due warnings (next 7 days)
        var today = DateTime.UtcNow.Date;
        var sevenDaysLater = today.AddDays(7);

        var upcomingBills = await _billRepository.GetUpcomingBillsAsync(userId, today, sevenDaysLater);

        foreach (var bill in upcomingBills)
        {
            string severity;
            var daysUntilDue = (bill.DueDate - today).Days;

            if (daysUntilDue <= 3)
                severity = "Critical";
            else
                severity = "Warning";

            var message = $"{bill.Title} faturanızın son ödeme tarihi {bill.DueDate:dd MMM} tarihinde.";

            warnings.Add(new FinancialWarningDto
            {
                Type = "BillDue",
                Message = message,
                Severity = severity
            });
        }

        return warnings;
    }
}