using FamilyBudget.Application.DTOs.Auth;
using FamilyBudget.Application.Services;
using FamilyBudget.Domain.Entities;
using FamilyBudget.Application.Interfaces;
using System;
using System.Threading.Tasks;
using Xunit;

namespace FamilyBudget.Tests;

public class AuthServiceTests
{
    private class FakeUserRepository : IUserRepository
    {
        private readonly User? _userToReturn;
        private readonly bool _emailExists;

        public FakeUserRepository(User? userToReturn = null, bool emailExists = false)
        {
            _userToReturn = userToReturn;
            _emailExists = emailExists;
        }

        public Task<User?> GetByEmailAsync(string email)
        {
            return Task.FromResult(_userToReturn);
        }

        public Task AddAsync(User user)
        {
            // Simulate adding a user
            return Task.CompletedTask;
        }

        public Task<bool> ExistsAsync(string email)
        {
            return Task.FromResult(_emailExists);
        }
    }

    private class FakeJwtService : IJwtService
    {
        public string GenerateToken(User user)
        {
            return "fake-token";
        }
    }

    [Fact]
    public async Task RegisterAsync_Throws_When_Email_Already_Exists()
    {
        // Arrange
        var existingUser = new User { Id = Guid.NewGuid(), Email = "existing@example.com", PasswordHash = "hash", Name = "Existing User" };
        var userRepository = new FakeUserRepository(emailExists: true);
        var jwtService = new FakeJwtService();
        var authService = new AuthService(userRepository, jwtService);

        var registerDto = new RegisterDto { Email = "existing@example.com", Password = "password", Name = "New User" };

        // Act & Assert
        await Assert.ThrowsAsync<Exception>(async () =>
            await authService.RegisterAsync(registerDto));
    }

    [Fact]
    public async Task LoginAsync_Throws_When_Password_Is_Wrong()
    {
        // Arrange
        var user = new User { Id = Guid.NewGuid(), Email = "user@example.com", PasswordHash = BCrypt.Net.BCrypt.HashPassword("correctpassword"), Name = "User" };
        var userRepository = new FakeUserRepository(userToReturn: user);
        var jwtService = new FakeJwtService();
        var authService = new AuthService(userRepository, jwtService);

        var loginDto = new LoginDto { Email = "user@example.com", Password = "wrongpassword" };

        // Act & Assert
        await Assert.ThrowsAsync<Exception>(async () =>
            await authService.LoginAsync(loginDto));
    }
}