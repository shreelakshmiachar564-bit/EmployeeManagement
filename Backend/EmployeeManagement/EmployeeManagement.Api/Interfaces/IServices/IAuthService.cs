using EmployeeManagement.Api.DTOs.Auth;

namespace EmployeeManagement.Api.Interfaces.IServices
{
    public interface IAuthService
    {
        Task<(bool Success, IEnumerable<string> Errors)> RegisterAsync(RegisterDto dto);
        Task<LoginResponseDto?> LoginAsync(LoginDto dto);
    }
}
