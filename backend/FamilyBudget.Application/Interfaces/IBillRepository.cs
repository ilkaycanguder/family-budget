using System.Collections.Generic;
using System.Threading.Tasks;
using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Interfaces
{
    /// <summary>
    /// Repository for managing Bill entities.
    /// </summary>
    public interface IBillRepository : IRepository<Bill>
    {
        /// <summary>
        /// Gets all bills for a specific user.
        /// </summary>
        /// <param name="userId">The user identifier.</param>
        /// <returns>A collection of bills.</returns>
        Task<IReadOnlyCollection<Bill>> GetByUserIdAsync(Guid userId);

        /// <summary>
        /// Gets all unpaid bills for a specific user.
        /// </summary>
        /// <param name="userId">The user identifier.</param>
        /// <returns>A collection of unpaid bills.</returns>
        Task<IReadOnlyCollection<Bill>> GetUnpaidByUserIdAsync(Guid userId);

        /// <summary>
        /// Gets bills for a specific user that are due within a date range.
        /// </summary>
        /// <param name="userId">The user identifier.</param>
        /// <param name="from">The start date (inclusive).</param>
        /// <param name="to">The end date (inclusive).</param>
        /// <returns>A collection of bills.</returns>
        Task<IReadOnlyCollection<Bill>> GetUpcomingBillsAsync(Guid userId, DateTime from, DateTime to);
    }
}