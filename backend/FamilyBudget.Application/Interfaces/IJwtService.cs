using FamilyBudget.Domain.Entities;

namespace FamilyBudget.Application.Interfaces;

public interface IJwtService
{
    string GenerateToken(User user);
}