using FamilyBudget.Application.DTOs.Bill;

namespace FamilyBudget.Application.Services;

public interface IBillService
{
    Task<BillDto> CreateAsync(CreateBillDto dto);
    Task<IReadOnlyCollection<BillDto>> GetByUserIdAsync(Guid userId);
    Task MarkAsPaidAsync(Guid id);
    Task DeleteAsync(Guid id);
}