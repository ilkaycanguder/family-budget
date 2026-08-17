using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.DTOs.Category
{
    public class CreateCategoryDto
    {
        public Guid UserId { get; set; }
        public string Name { get; set; } = default!;
        public CategoryType Type { get; set; }
    }
}