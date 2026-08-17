using FamilyBudget.Application.DTOs.Bill;
using FamilyBudget.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FamilyBudget.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class BillsController : BaseApiController
{
    private readonly BillService _billService;

    public BillsController(BillService billService)
    {
        _billService = billService;
    }

    [HttpPost]
    public async Task<ActionResult<BillDto>> CreateAsync(CreateBillDto dto)
    {
        dto.UserId = GetUserId();
        var billDto = await _billService.CreateAsync(dto);
        return StatusCode(201, billDto);
    }

    [HttpGet]
    public async Task<ActionResult<List<BillDto>>> GetByUserIdAsync()
    {
        var userId = GetUserId();
        var bills = await _billService.GetByUserIdAsync(userId);
        return Ok(bills);
    }

    [HttpPut("{id}/pay")]
    public async Task<ActionResult> MarkAsPaidAsync(Guid id)
    {
        await _billService.MarkAsPaidAsync(id);
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteAsync(Guid id)
    {
        await _billService.DeleteAsync(id);
        return NoContent();
    }
}