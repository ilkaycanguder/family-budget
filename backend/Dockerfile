FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src
COPY ["FamilyBudget.Api/FamilyBudget.Api.csproj", "FamilyBudget.Api/"]
COPY ["FamilyBudget.Application/FamilyBudget.Application.csproj", "FamilyBudget.Application/"]
COPY ["FamilyBudget.Domain/FamilyBudget.Domain.csproj", "FamilyBudget.Domain/"]
COPY ["FamilyBudget.Infrastructure/FamilyBudget.Infrastructure.csproj", "FamilyBudget.Infrastructure/"]
RUN dotnet restore "FamilyBudget.Api/FamilyBudget.Api.csproj"
COPY . .
WORKDIR "/src/FamilyBudget.Api"
RUN dotnet build "FamilyBudget.Api.csproj" -c $BUILD_CONFIGURATION -o /app/build

FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "FamilyBudget.Api.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "FamilyBudget.Api.dll"]