namespace FamilyBudget.Application.DTOs.Dashboard;

public class FinancialWarningDto
{
    public string Type { get; init; } = string.Empty; // "SpendingIncrease" or "BillDue"
    public string Message { get; init; } = string.Empty;
    public string Severity { get; init; } = string.Empty; // "Info", "Warning", "Critical"
}