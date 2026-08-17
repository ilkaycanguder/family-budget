using FamilyBudget.Application.DTOs.Category;

namespace FamilyBudget.Application.Services;

public interface ICategoryService
{
    Task<CategoryDto> CreateAsync(CreateCategoryDto dto);
    Task<IReadOnlyCollection<CategoryDto>> GetByUserIdAsync(Guid userId);
    Task DeleteAsync(Guid id);
}