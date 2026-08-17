using System;

namespace FamilyBudget.Application.DTOs.Expense
{
    public class CreateExpenseDto
    {
        public Guid UserId { get; set; }
        public Guid? CategoryId { get; set; }
        public string Description { get; set; } = default!;
        public decimal Amount { get; set; }
        public DateTime Date { get; set; }
    }
}