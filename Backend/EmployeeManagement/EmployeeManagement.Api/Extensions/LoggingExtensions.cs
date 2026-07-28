using Serilog;

namespace EmployeeManagement.Api.Extensions;

public static class LoggingExtensions
{
    public static WebApplicationBuilder AddLoggingConfiguration(
        this WebApplicationBuilder builder)
    {
        Log.Logger = new LoggerConfiguration()
            .ReadFrom.Configuration(builder.Configuration)
            .WriteTo.Console()
            .WriteTo.File(
                "Logs/log-.txt",
                rollingInterval: RollingInterval.Day)
            .CreateLogger();

        builder.Host.UseSerilog();

        return builder;
    }
}