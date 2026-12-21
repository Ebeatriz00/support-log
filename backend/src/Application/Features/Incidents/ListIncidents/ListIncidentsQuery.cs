using Domain.Incidents;

namespace Application.Features.Incidents.ListIncidents;

public sealed record ListIncidentsQuery(
    IncidentStatus? Status,
    IncidentPriority? Priority,
    Guid? ModuleId,
    string? Search,
    int Page = 1,
    int PageSize = 20);

public sealed record IncidentSummary(
    Guid Id,
    string Code,
    string Title,
    string ModuleName,
    IncidentCategory Category,
    IncidentPriority Priority,
    IncidentStatus Status,
    string RequesterName,
    string? AssigneeName,
    DateTimeOffset CreatedAt);
