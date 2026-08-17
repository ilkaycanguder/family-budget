using FamilyBudget.Application.DTOs.Bill;
using FamilyBudget.Application.Interfaces;
using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Services;

public class BillService
{
    private readonly IBillRepository _billRepository;

    public BillService(IBillRepository billRepository)
    {
        _billRepository = billRepository;
    }

    public async Task<BillDto> CreateAsync(CreateBillDto dto)
    {
        var bill = new Bill
        {
            Id = Guid.NewGuid(),
            UserId = dto.UserId,
            CategoryId = dto.CategoryId,
            Title = dto.Title,
            Amount = dto.Amount,
            DueDate = dto.DueDate,
            IsPaid = false,
            PaidAt = null,
            CreatedAt = DateTime.UtcNow
        };

        await _billRepository.AddAsync(bill);

        return new BillDto
        {
            Id = bill.Id,
            UserId = bill.UserId,
            CategoryId = bill.CategoryId,
            Title = bill.Title,
            Amount = bill.Amount,
            DueDate = bill.DueDate,
            IsPaid = bill.IsPaid,
            PaidAt = bill.PaidAt
        };
    }

    public async Task<IReadOnlyCollection<BillDto>> GetByUserIdAsync(Guid userId)
    {
        var bills = await _billRepository.GetByUserIdAsync(userId);
        return bills.Select(b => new BillDto
        {
            Id = b.Id,
            UserId = b.UserId,
            CategoryId = b.CategoryId,
            Title = b.Title,
            Amount = b.Amount,
            DueDate = b.DueDate,
            IsPaid = b.IsPaid,
            PaidAt = b.PaidAt
        }).ToList();
    }

    public async Task MarkAsPaidAsync(Guid id)
    {
        var bill = await _billRepository.GetByIdAsync(id);
        if (bill == null)
        {
            throw new KeyNotFoundException($"Bill with id {id} not found.");
        }

        bill.IsPaid = true;
        bill.PaidAt = DateTime.UtcNow;

        await _billRepository.UpdateAsync(bill);
    }

    public async Task DeleteAsync(Guid id)
    {
        var bill = await _billRepository.GetByIdAsync(id);
        if (bill == null)
        {
            throw new KeyNotFoundException($"Bill with id {id} not found.");
        }

        await _billRepository.DeleteAsync(bill);
    }
}