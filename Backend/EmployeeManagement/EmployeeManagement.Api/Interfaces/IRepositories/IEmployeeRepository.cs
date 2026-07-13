using EmployeeManagement.Api.Models;

namespace EmployeeManagement.Api.Interfaces.IRepositories
{
    public interface IEmployeeRepository
    {
        Task<IEnumerable<Employee>> GetAllAsync();
        Task<Employee> AddAsync(Employee employee);
        Task<Employee?> GetByIdAsync(int id);

        Task SaveChangesAsync();
        Task DeleteAsync(Employee employee);
    }
}
