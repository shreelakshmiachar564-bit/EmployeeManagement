using EmployeeManagement.Api.DTOs.Department;

namespace EmployeeManagement.Api.Interfaces.IServices
{
    public interface IDepartmentService
    {
        Task<IEnumerable<DepartmentResponseDto>> GetAllAsync();
        Task<DepartmentResponseDto> GetByIdAsync(int id);
        Task<DepartmentResponseDto> AddAsync(CreateDepartmentDto dto);
        Task<DepartmentResponseDto?> UpdateAsync(int id, UpdateDepartmentDto dto);
        Task<bool> DeleteAsync(int id);

    }
}
