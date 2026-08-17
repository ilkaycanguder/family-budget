using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Interfaces
{
    public interface ICategoryRepository : IRepository<Category>
    {
        Task<IReadOnlyList<Category>> GetByUserIdAsync(Guid userId);
    }
}