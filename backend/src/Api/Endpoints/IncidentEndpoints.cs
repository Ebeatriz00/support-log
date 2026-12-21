using Api.Common;

using Application.Features.Incidents.AssignIncident;
using Application.Features.Incidents.CommentIncident;
using Application.Features.Incidents.CreateIncident;
using Application.Features.Incidents.GetIncident;
using Application.Features.Incidents.ListIncidents;
using Application.Features.Incidents.ReopenIncident;
using Application.Features.Incidents.ResolveIncident;

namespace Api.Endpoints;

internal static class IncidentEndpoints
{
    public static IEndpointRouteBuilder MapIncidentEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/incidents").WithTags("Incidents").RequireAuthorization();

        group.MapGet("/", ([AsParameters] ListIncidentsQuery query, ListIncidentsHandler handler, CancellationToken ct) => handler.Handle(query, ct))
            .WithValidation<ListIncidentsQuery>();

        group.MapGet("/{id:guid}", (Guid id, GetIncidentHandler handler, CancellationToken ct) => handler.Handle(id, ct));

        group.MapPost("/", async (CreateIncidentRequest request, CreateIncidentHandler handler, CancellationToken ct) =>
            {
                var incident = await handler.Handle(request, ct);
                return TypedResults.Created($"/api/incidents/{incident.Id}", incident);
            })
            .WithValidation<CreateIncidentRequest>();

        group.MapPost("/{id:guid}/assign", async (Guid id, AssignIncidentHandler handler, CancellationToken ct) =>
            {
                await handler.Handle(id, ct);
                return TypedResults.NoContent();
            })
            .ProducesProblem(StatusCodes.Status422UnprocessableEntity);

        group.MapPost("/{id:guid}/comments", async (Guid id, CommentRequest request, CommentIncidentHandler handler, CancellationToken ct) =>
            {
                await handler.Handle(id, request, ct);
                return TypedResults.NoContent();
            })
            .WithValidation<CommentRequest>();

        group.MapPost("/{id:guid}/resolve", async (Guid id, ResolveRequest request, ResolveIncidentHandler handler, CancellationToken ct) =>
            {
                await handler.Handle(id, request, ct);
                return TypedResults.NoContent();
            })
            .WithValidation<ResolveRequest>()
            .ProducesProblem(StatusCodes.Status422UnprocessableEntity);

        group.MapPost("/{id:guid}/reopen", async (Guid id, ReopenRequest request, ReopenIncidentHandler handler, CancellationToken ct) =>
            {
                await handler.Handle(id, request, ct);
                return TypedResults.NoContent();
            })
            .WithValidation<ReopenRequest>()
            .RequireAuthorization(Policies.CanReopenIncidents)
            .ProducesProblem(StatusCodes.Status422UnprocessableEntity);

        return app;
    }
}
