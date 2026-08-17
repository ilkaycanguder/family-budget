using FamilyBudget.Application.DTOs.Income;
using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Services;

public class IncomeService : IIncomeService
{
    private readonly IIncomeRepository _incomeRepository;

    public IncomeService(IIncomeRepository incomeRepository)
    {
        _incomeRepository = incomeRepository;
    }

    public async Task<IncomeDto> CreateAsync(CreateIncomeDto dto)
    {
        var income = new Income
        {
            Id = Guid.NewGuid(),
            UserId = dto.UserId,
            CategoryId = dto.CategoryId,
            Description = dto.Description,
            Amount = dto.Amount,
            Date = dto.Date,
            CreatedAt = DateTime.UtcNow
        };

        await _incomeRepository.AddAsync(income);

        return new IncomeDto
        {
            Id = income.Id,
            UserId = income.UserId,
            CategoryId = income.CategoryId,
            Description = income.Description,
            Amount = income.Amount,
            Date = income.Date
        };
    }

    public async Task<IReadOnlyCollection<IncomeDto>> GetByUserIdAsync(Guid userId)
    {
        var incomes = await _incomeRepository.GetByUserIdAsync(userId);
        return incomes.Select(i => new IncomeDto
        {
            Id = i.Id,
            UserId = i.UserId,
            CategoryId = i.CategoryId,
            Description = i.Description,
            Amount = i.Amount,
            Date = i.Date
        }).ToList();
    }

    public async Task DeleteAsync(Guid id)
    {
        var income = await _incomeRepository.GetByIdAsync(id);
        if (income == null)
        {
            throw new KeyNotFoundException($"Income with id {id} not found.");
        }

        await _incomeRepository.DeleteAsync(income);
    }
}