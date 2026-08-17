using FamilyBudget.Application.DTOs.Category;
using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Services;

public class CategoryService
{
    private readonly ICategoryRepository _categoryRepository;

    public CategoryService(ICategoryRepository categoryRepository)
    {
        _categoryRepository = categoryRepository;
    }

    public async Task<CategoryDto> CreateAsync(CreateCategoryDto dto)
    {
        var category = new Category
        {
            Id = Guid.NewGuid(),
            UserId = dto.UserId,
            Name = dto.Name,
            Type = dto.Type,
            CreatedAt = DateTime.UtcNow
        };

        await _categoryRepository.AddAsync(category);

        return new CategoryDto
        {
            Id = category.Id,
            UserId = category.UserId,
            Name = category.Name,
            Type = category.Type
        };
    }

    public async Task<IReadOnlyCollection<CategoryDto>> GetByUserIdAsync(Guid userId)
    {
        var categories = await _categoryRepository.GetByUserIdAsync(userId);
        return categories.Select(c => new CategoryDto
        {
            Id = c.Id,
            UserId = c.UserId,
            Name = c.Name,
            Type = c.Type
        }).ToList();
    }

    public async Task DeleteAsync(Guid id)
    {
        var category = await _categoryRepository.GetByIdAsync(id);
        if (category == null)
        {
            throw new KeyNotFoundException($"Category with id {id} not found.");
        }

        await _categoryRepository.DeleteAsync(category);
    }
}