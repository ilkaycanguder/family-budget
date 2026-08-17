using System.Collections.Generic;
using System.Threading.Tasks;
using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Interfaces
{
    /// <summary>
    /// Repository for managing Expense entities.
    /// </summary>
    public interface IExpenseRepository : IRepository<Expense>
    {
        /// <summary>
        /// Gets all expenses for a specific user.
        /// </summary>
        /// <param name="userId">The user identifier.</param>
        /// <returns>A collection of expenses.</returns>
        Task<IReadOnlyCollection<Expense>> GetByUserIdAsync(Guid userId);

        /// <summary>
        /// Gets expenses for a specific user within a date range.
        /// </summary>
        /// <param name="userId">The user identifier.</param>
        /// <param name="from">The start date (inclusive).</param>
        /// <param name="to">The end date (inclusive).</param>
        /// <returns>A collection of expenses.</returns>
        Task<IReadOnlyCollection<Expense>> GetByUserIdAndDateRangeAsync(Guid userId, DateTime from, DateTime to);

        /// <summary>
        /// Gets an expense by its identifier and user identifier.
        /// </summary>
        /// <param name="id">The expense identifier.</param>
        /// <param name="userId">The user identifier.</param>
        /// <returns>The expense if found and belongs to the user; otherwise null.</returns>
        Task<Expense?> GetByIdAsync(Guid id, Guid userId);
    }
}