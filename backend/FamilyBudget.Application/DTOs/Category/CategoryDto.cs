using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.DTOs.Category;

public class CategoryDto
{
    public Guid Id { get; init; }
    public Guid UserId { get; init; }
    public string Name { get; init; } = default!;
    public CategoryType Type { get; init; }
}