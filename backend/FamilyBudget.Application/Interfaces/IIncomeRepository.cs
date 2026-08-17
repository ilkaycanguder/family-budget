using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Interfaces
{
    public interface IIncomeRepository : IRepository<Income>
    {
        Task<IReadOnlyList<Income>> GetByUserIdAsync(Guid userId);
    }
}