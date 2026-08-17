using System;

namespace FamilyBudget.Domain.Entities
{
    public class Category
    {
        public Guid Id { get; set; }
        public Guid UserId { get; set; }
        public string Name { get; set; } = default!;
        public CategoryType Type { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public enum CategoryType
    {
        Income,
        Expense
    }
}