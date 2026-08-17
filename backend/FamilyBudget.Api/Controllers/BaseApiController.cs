using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace FamilyBudget.Api.Controllers;

public abstract class BaseApiController : ControllerBase
{
    protected Guid GetUserId()
    {
        var claim = User.FindFirst(ClaimTypes.NameIdentifier) ?? User.FindFirst("sub")
            ?? throw new UnauthorizedAccessException("User ID claim missing");
        return Guid.Parse(claim.Value);
    }
}