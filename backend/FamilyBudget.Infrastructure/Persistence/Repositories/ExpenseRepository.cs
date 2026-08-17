using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace FamilyBudget.Infrastructure.Persistence.Repositories;

public class ExpenseRepository : IExpenseRepository
{
    private readonly AppDbContext _context;

    public ExpenseRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Expense?> GetByIdAsync(Guid id)
    {
        return await _context.Expenses.FindAsync(id);
    }

    public async Task<Expense?> GetByIdAsync(Guid id, Guid userId)
    {
        if (userId == Guid.Empty)
            throw new ArgumentException("User ID cannot be empty.", nameof(userId));

        return await _context.Expenses
            .FirstOrDefaultAsync(e => e.Id == id && e.UserId == userId);
    }

    public async Task<IReadOnlyList<Expense>> GetAllAsync()
    {
        return await _context.Expenses.ToListAsync();
    }

    public async Task<Expense> AddAsync(Expense entity)
    {
        await _context.Expenses.AddAsync(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task UpdateAsync(Expense entity)
    {
        _context.Expenses.Update(entity);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Expense entity)
    {
        _context.Expenses.Remove(entity);
        await _context.SaveChangesAsync();
    }

    public async Task<IReadOnlyCollection<Expense>> GetByUserIdAsync(Guid userId)
    {
        if (userId == Guid.Empty)
            throw new ArgumentException("User ID cannot be empty.", nameof(userId));

        return await _context.Expenses
            .Where(e => e.UserId == userId)
            .ToListAsync();
    }

    public async Task<IReadOnlyCollection<Expense>> GetByUserIdAndDateRangeAsync(Guid userId, DateTime from, DateTime to)
    {
        if (userId == Guid.Empty)
            throw new ArgumentException("User ID cannot be empty.", nameof(userId));

        return await _context.Expenses
            .Where(e => e.UserId == userId && e.Date >= from && e.Date <= to)
            .ToListAsync();
    }
}