using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace FamilyBudget.Infrastructure.Persistence.Repositories;

public class CategoryRepository : ICategoryRepository
{
    private readonly AppDbContext _context;

    public CategoryRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Category?> GetByIdAsync(Guid id)
        => await _context.Categories.FindAsync(id);

    public async Task<IReadOnlyList<Category>> GetAllAsync()
        => await _context.Categories.ToListAsync();

    public async Task<Category> AddAsync(Category entity)
    {
        await _context.Categories.AddAsync(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task UpdateAsync(Category entity)
    {
        _context.Categories.Update(entity);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Category entity)
    {
        _context.Categories.Remove(entity);
        await _context.SaveChangesAsync();
    }

    public async Task<IReadOnlyList<Category>> GetByUserIdAsync(Guid userId)
        => await _context.Categories.Where(c => c.UserId == userId).ToListAsync();
}