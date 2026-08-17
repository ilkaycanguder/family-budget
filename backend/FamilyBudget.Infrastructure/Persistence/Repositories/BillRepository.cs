using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace FamilyBudget.Infrastructure.Persistence.Repositories;

public class BillRepository : IBillRepository
{
    private readonly AppDbContext _context;

    public BillRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Bill?> GetByIdAsync(Guid id)
    {
        return await _context.Bills.FindAsync(id);
    }

    public async Task<IReadOnlyList<Bill>> GetAllAsync()
    {
        return await _context.Bills.ToListAsync();
    }

    public async Task<Bill> AddAsync(Bill entity)
    {
        await _context.Bills.AddAsync(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task UpdateAsync(Bill entity)
    {
        _context.Bills.Update(entity);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Bill entity)
    {
        _context.Bills.Remove(entity);
        await _context.SaveChangesAsync();
    }

    public async Task<IReadOnlyCollection<Bill>> GetByUserIdAsync(Guid userId)
    {
        if (userId == Guid.Empty)
            throw new ArgumentException("User ID cannot be empty.", nameof(userId));

        return await _context.Bills
            .Where(b => b.UserId == userId)
            .ToListAsync();
    }

    public async Task<IReadOnlyCollection<Bill>> GetUnpaidByUserIdAsync(Guid userId)
    {
        if (userId == Guid.Empty)
            throw new ArgumentException("User ID cannot be empty.", nameof(userId));

        return await _context.Bills
            .Where(b => b.UserId == userId && !b.IsPaid)
            .ToListAsync();
    }

    public async Task<IReadOnlyCollection<Bill>> GetUpcomingBillsAsync(Guid userId, DateTime from, DateTime to)
    {
        if (userId == Guid.Empty)
            throw new ArgumentException("User ID cannot be empty.", nameof(userId));

        return await _context.Bills
            .Where(b => b.UserId == userId && !b.IsPaid && b.DueDate >= from && b.DueDate <= to)
            .ToListAsync();
    }
}