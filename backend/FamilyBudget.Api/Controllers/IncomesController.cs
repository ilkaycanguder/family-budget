using FamilyBudget.Application.DTOs.Income;
using FamilyBudget.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FamilyBudget.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class IncomesController : BaseApiController
{
    private readonly IncomeService _incomeService;

    public IncomesController(IncomeService incomeService)
    {
        _incomeService = incomeService;
    }

    [HttpPost]
    public async Task<ActionResult<IncomeDto>> CreateAsync(CreateIncomeDto dto)
    {
        dto.UserId = GetUserId();
        var incomeDto = await _incomeService.CreateAsync(dto);
        return StatusCode(201, incomeDto);
    }

    [HttpGet]
    public async Task<ActionResult<List<IncomeDto>>> GetByUserIdAsync()
    {
        var userId = GetUserId();
        var incomes = await _incomeService.GetByUserIdAsync(userId);
        return Ok(incomes);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteAsync(Guid id)
    {
        await _incomeService.DeleteAsync(id);
        return NoContent();
    }
}