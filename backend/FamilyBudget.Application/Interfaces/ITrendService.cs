using FamilyBudget.Application.DTOs.Dashboard;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace FamilyBudget.Application.Interfaces;

public interface ITrendService
{
    Task<List<SpendingTrendDto>> GetSpendingTrendsAsync(Guid userId);
    Task<List<FinancialWarningDto>> GetFinancialWarningsAsync(Guid userId);
}