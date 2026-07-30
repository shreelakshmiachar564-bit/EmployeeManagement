using EmployeeManagement.Api.Models;

namespace EmployeeManagement.Api.Interfaces;

public interface IJwtTokenService
{
    string GenerateToken(ApplicationUser user, IList<string> roles);
}