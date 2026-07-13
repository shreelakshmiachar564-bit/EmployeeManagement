using EmployeeManagement.Api.Data;
using EmployeeManagement.Api.Interfaces.IRepositories;
using EmployeeManagement.Api.Interfaces.IServices;
using EmployeeManagement.Api.Repositories;
using EmployeeManagement.Api.Services;
using Microsoft.EntityFrameworkCore;
using EmployeeManagement.Api.Mappings;

var builder = WebApplication.CreateBuilder(args);

//controllers
builder.Services.AddControllers();

//dbcontext
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

//register repository
builder.Services.AddScoped<IEmployeeRepository, EmployeeRepository>();

//register service
builder.Services.AddScoped<IEmployeeService, EmployeeService>();

//register autpomapper
builder.Services.AddAutoMapper(typeof(EmployeeProfile));

//swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();