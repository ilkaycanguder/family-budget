using FamilyBudget.Application.DTOs.Expense;

namespace FamilyBudget.Application.Services;

public interface IExpenseService
{
    Task<ExpenseDto> CreateAsync(CreateExpenseDto dto);
    Task<IReadOnlyCollection<ExpenseDto>> GetByUserIdAsync(Guid userId);
    Task DeleteAsync(Guid id);
}