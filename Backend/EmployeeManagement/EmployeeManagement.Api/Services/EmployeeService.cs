using AutoMapper;
using EmployeeManagement.Api.DTOs.Employee;
using EmployeeManagement.Api.Interfaces.IRepositories;
using EmployeeManagement.Api.Interfaces.IServices;
using EmployeeManagement.Api.Models;

namespace EmployeeManagement.Api.Services;

public class EmployeeService : IEmployeeService
{
    private readonly IEmployeeRepository _employeeRepository;
    private readonly IMapper _mapper;

    public EmployeeService(IEmployeeRepository employeeRepository,IMapper mapper)
    {
        _employeeRepository = employeeRepository;
        _mapper = mapper;
    }

    public async Task<IEnumerable<Employee>> GetAllAsync()
    {
        return await _employeeRepository.GetAllAsync();
    }

    public async Task<EmployeeResponseDto> AddAsync(CreateEmployeeDto dto)
    {
        // Convert DTO to Entity
        var employee = _mapper.Map<Employee>(dto);

        // Business Rule
        employee.IsActive = true;

        // Save to Database
        employee = await _employeeRepository.AddAsync(employee);

        // Convert Entity to Response DTO
        return _mapper.Map<EmployeeResponseDto>(employee);
    }
    public async Task<EmployeeResponseDto?> GetByIdAsync(int id)
    {
        var employee = await _employeeRepository.GetByIdAsync(id);

        if (employee == null)
            return null;

        return _mapper.Map<EmployeeResponseDto>(employee);
    }
}