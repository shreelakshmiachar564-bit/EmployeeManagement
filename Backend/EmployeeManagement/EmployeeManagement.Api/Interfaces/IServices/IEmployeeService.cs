using EmployeeManagement.Api.DTOs.Employee;
using EmployeeManagement.Api.Models;

namespace EmployeeManagement.Api.Interfaces.IServices
{
    public interface IEmployeeService
    {
        Task<IEnumerable<Employee>> GetAllAsync();
        Task<EmployeeResponseDto> AddAsync(CreateEmployeeDto dto);
        Task<EmployeeResponseDto?> GetByIdAsync(int id);
        Task<EmployeeResponseDto?> UpdateAsync(int id, UpdateEmployeeDto dto);
        Task<bool> DeleteAsync(int id);
    }
}
