using Domain.Incidents;

namespace Application.Features.Incidents.CreateIncident;

public sealed record CreateIncidentRequest(
    string Title,
    string Description,
    Guid ModuleId,
    IncidentCategory Category,
    IncidentPriority Priority,
    IncidentChannel Channel,
    string RequesterName,
    string RequesterArea);

public sealed record CreateIncidentResponse(Guid Id, string Code);
