using FamilyBudget.Application.DTOs.Income;

namespace FamilyBudget.Application.Services;

public interface IIncomeService
{
    Task<IncomeDto> CreateAsync(CreateIncomeDto dto);
    Task<IReadOnlyCollection<IncomeDto>> GetByUserIdAsync(Guid userId);
    Task DeleteAsync(Guid id);
}