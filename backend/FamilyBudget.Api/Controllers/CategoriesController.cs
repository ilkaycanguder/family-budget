using FamilyBudget.Application.DTOs.Category;
using FamilyBudget.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FamilyBudget.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class CategoriesController : BaseApiController
{
    private readonly CategoryService _categoryService;

    public CategoriesController(CategoryService categoryService)
    {
        _categoryService = categoryService;
    }

    [HttpPost]
    public async Task<ActionResult<CategoryDto>> CreateAsync(CreateCategoryDto dto)
    {
        dto.UserId = GetUserId();
        var categoryDto = await _categoryService.CreateAsync(dto);
        return StatusCode(201, categoryDto);
    }

    [HttpGet]
    public async Task<ActionResult<List<CategoryDto>>> GetByUserIdAsync()
    {
        var userId = GetUserId();
        var categories = await _categoryService.GetByUserIdAsync(userId);
        return Ok(categories);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteAsync(Guid id)
    {
        await _categoryService.DeleteAsync(id);
        return NoContent();
    }
}