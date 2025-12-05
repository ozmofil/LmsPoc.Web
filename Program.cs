using LmsPoc.Web.Application.Interfaces;
using LmsPoc.Web.Application.Services;
using LmsPoc.Web.Infrastructure.Logging;

var builder = WebApplication.CreateBuilder(args);

// MVC
builder.Services.AddControllersWithViews();

// Application & Infrastructure servisleri
builder.Services.AddSingleton<IContentMetadataService, InMemoryContentMetadataService>();
builder.Services.AddSingleton<IStatementFactory, Cmi5StatementFactory>();
builder.Services.AddSingleton<ILearningLogService, InMemoryLearningLogService>();

var app = builder.Build();

// Pipeline
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

// default route
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
