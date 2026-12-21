using Application.Features.Dashboard;
using Application.Features.Modules;
using Application.Features.Solutions;

namespace Api.Endpoints;

internal static class CatalogEndpoints
{
    public static IEndpointRouteBuilder MapCatalogEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api").RequireAuthorization();

        group.MapGet("/modules", (ListModulesHandler handler, CancellationToken ct) => handler.Handle(ct)).WithTags("Modules");

        group.MapGet("/solutions", (string? q, SearchSolutionsHandler handler, CancellationToken ct) => handler.Handle(q, ct)).WithTags("Knowledge base");

        group.MapGet("/dashboard", (GetDashboardHandler handler, CancellationToken ct) => handler.Handle(ct)).WithTags("Dashboard");

        return app;
    }
}
