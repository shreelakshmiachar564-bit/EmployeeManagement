using EmployeeManagement.Api.Data;
using EmployeeManagement.Api.DTOs.Department;
using EmployeeManagement.Api.Interfaces.IServices;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;

namespace EmployeeManagement.Api.Services
{
    public class DepartmentService:IDepartmentService
    {
        private readonly ApplicationDbContext _context;

        public DepartmentService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<DepartmentResponseDto>> GetAllAsync()
        {
            return await _context.Departments
                .Select(d => new DepartmentResponseDto
                {
                    Id = d.Id,
                    Name = d.Name,
                    Description = d.Description,
                    IsActive = d.IsActive
                })
                .ToListAsync();
        }

        public async Task<DepartmentResponseDto?> GetByIdAsync(int id)
        {
            return await _context.Departments
                .Where(d => d.Id == id)
                .Select(d=> new DepartmentResponseDto
                {
                    Id = d.Id,
                    Name = d.Name,
                    Description = d.Description,
                    IsActive = d.IsActive
                })
                .FirstOrDefaultAsync();
        }

        public async Task<DepartmentResponseDto> AddAsync(CreateDepartmentDto dto)
        {
            var department = new Models.Department
            {
                Name = dto.Name,
                Description = dto.Description,
                IsActive = true // Default to active when creating
            };
            _context.Departments.Add(department);
            await _context.SaveChangesAsync();
            return new DepartmentResponseDto
            {
                Id = department.Id,
                Name = department.Name,
                Description = department.Description,
                IsActive = department.IsActive
            };
        }
        public async Task<DepartmentResponseDto?> UpdateAsync(int id, UpdateDepartmentDto
            dto)
        {
            var department = await _context.Departments.FindAsync(id);
            if (department == null)
            {
                return null;
            }
            department.Name = dto.Name;
            department.Description = dto.Description;
            department.IsActive = dto.IsActive;
            await _context.SaveChangesAsync();
            return new DepartmentResponseDto
            {
                Id = department.Id,
                Name = department.Name,
                Description = department.Description,
                IsActive = department.IsActive
            };
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var department = await _context.Departments.FindAsync(id);
            if (department == null)
            {
                return false;
            }
            _context.Departments
                .Remove(department);
            await _context.SaveChangesAsync();
            return true;
        }

    }
}
