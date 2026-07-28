using EmployeeManagement.Api.DTOs.Auth;
using EmployeeManagement.Api.Interfaces;
using EmployeeManagement.Api.Interfaces.IServices;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        var result = await _authService.RegisterAsync(dto);

        if (!result.Success)
        {
            return BadRequest(result.Errors);
        }

        return Ok(new
        {
            Message = "User registered successfully."
        });
    }
}