using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace FamilyBudget.Infrastructure.Persistence.Repositories;

public class IncomeRepository : IIncomeRepository
{
    private readonly AppDbContext _context;

    public IncomeRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Income?> GetByIdAsync(Guid id)
        => await _context.Incomes.FindAsync(id);

    public async Task<IReadOnlyList<Income>> GetAllAsync()
        => await _context.Incomes.ToListAsync();

    public async Task<Income> AddAsync(Income entity)
    {
        await _context.Incomes.AddAsync(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task UpdateAsync(Income entity)
    {
        _context.Incomes.Update(entity);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Income entity)
    {
        _context.Incomes.Remove(entity);
        await _context.SaveChangesAsync();
    }

    public async Task<IReadOnlyList<Income>> GetByUserIdAsync(Guid userId)
        => await _context.Incomes.Where(i => i.UserId == userId).ToListAsync();
}