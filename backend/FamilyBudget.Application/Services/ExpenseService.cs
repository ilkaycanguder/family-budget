using FamilyBudget.Application.DTOs.Expense;
using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Services;

public class ExpenseService
{
    private readonly IExpenseRepository _expenseRepository;

    public ExpenseService(IExpenseRepository expenseRepository)
    {
        _expenseRepository = expenseRepository;
    }

    public async Task<ExpenseDto> CreateAsync(CreateExpenseDto dto)
    {
        var expense = new Expense
        {
            Id = Guid.NewGuid(),
            UserId = dto.UserId,
            CategoryId = dto.CategoryId,
            Description = dto.Description,
            Amount = dto.Amount,
            Date = dto.Date,
            CreatedAt = DateTime.UtcNow
        };

        await _expenseRepository.AddAsync(expense);

        return new ExpenseDto
        {
            Id = expense.Id,
            UserId = expense.UserId,
            CategoryId = expense.CategoryId,
            Description = expense.Description,
            Amount = expense.Amount,
            Date = expense.Date
        };
    }

    public async Task<IReadOnlyCollection<ExpenseDto>> GetByUserIdAsync(Guid userId)
    {
        var expenses = await _expenseRepository.GetByUserIdAsync(userId);
        return expenses.Select(e => new ExpenseDto
        {
            Id = e.Id,
            UserId = e.UserId,
            CategoryId = e.CategoryId,
            Description = e.Description,
            Amount = e.Amount,
            Date = e.Date
        }).ToList();
    }

    public async Task DeleteAsync(Guid id, Guid userId)
    {
        var expense = await _expenseRepository.GetByIdAsync(id, userId);
        if (expense == null)
        {
            throw new KeyNotFoundException($"Expense with id {id} not found.");
        }

        await _expenseRepository.DeleteAsync(expense);
    }
}