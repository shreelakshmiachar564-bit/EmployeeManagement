using EmployeeManagement.Api.Data;
using EmployeeManagement.Api.Extensions;
using EmployeeManagement.Api.Interfaces.IRepositories;
using EmployeeManagement.Api.Interfaces.IServices;
using EmployeeManagement.Api.Mappings;
using EmployeeManagement.Api.Repositories;
using EmployeeManagement.Api.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

//controllers
builder.Services.AddControllers();

builder.Services.AddApplicationServices(builder.Configuration);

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