using System;

namespace FamilyBudget.Application.DTOs.Bill
{
    public class CreateBillDto
    {
        public Guid UserId { get; set; }
        public Guid? CategoryId { get; set; }
        public string Title { get; set; } = default!;
        public decimal Amount { get; set; }
        public DateTime DueDate { get; set; }
    }
}