using EmployeeManagement.Api.DTOs.Employee;
using FluentValidation;

namespace EmployeeManagement.Api.Validators;

public class CreateEmployeeDtoValidator : AbstractValidator<CreateEmployeeDto>
{
    public CreateEmployeeDtoValidator()
    {
        RuleFor(x => x.FirstName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.LastName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress();

        RuleFor(x => x.Salary)
            .GreaterThan(0);

        RuleFor(x => x.DateOfJoining)
            .LessThanOrEqualTo(DateTime.Today);
    }
}