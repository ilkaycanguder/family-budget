using FamilyBudget.Application.DTOs.Expense;
using FamilyBudget.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FamilyBudget.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ExpensesController : BaseApiController
{
    private readonly ExpenseService _expenseService;

    public ExpensesController(ExpenseService expenseService)
    {
        _expenseService = expenseService;
    }

    [HttpPost]
    public async Task<ActionResult<ExpenseDto>> CreateAsync(CreateExpenseDto dto)
    {
        dto.UserId = GetUserId();
        var expenseDto = await _expenseService.CreateAsync(dto);
        return StatusCode(201, expenseDto);
    }

    [HttpGet]
    public async Task<ActionResult<List<ExpenseDto>>> GetByUserIdAsync()
    {
        var userId = GetUserId();
        var expenses = await _expenseService.GetByUserIdAsync(userId);
        return Ok(expenses);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteAsync(Guid id)
    {
        var userId = GetUserId();
        await _expenseService.DeleteAsync(id, userId);
        return NoContent();
    }
}