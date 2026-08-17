using FamilyBudget.Application.Services;
using Microsoft.Extensions.DependencyInjection;
using FamilyBudget.Application.Interfaces;

namespace FamilyBudget.Application
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddApplication(this IServiceCollection services)
        {
            services.AddScoped<IncomeService>();
            services.AddScoped<ExpenseService>();
            services.AddScoped<BillService>();
            services.AddScoped<CategoryService>();
            services.AddScoped<DashboardService>();
            services.AddScoped<AuthService>();
            services.AddScoped<ITrendService, TrendService>();

            return services;
        }
    }
}