var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddProblemDetails();

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler();
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/api/view", () =>
{
    var response = new
    {
        status = 200,
        messages = Array.Empty<string>(),
        data = new
        {
            title = "Hello World",
            textField = "Initial text from .NET API",
            products = new[]
            {
                new { name = "Laptop", price = 1200 },
                new { name = "Mouse", price = 25 }
            }
        }
    };

    return Results.Ok(response);
})
.WithName("GetView")
.WithTags("View");

app.MapFallbackToFile("index.html");

app.Run();
