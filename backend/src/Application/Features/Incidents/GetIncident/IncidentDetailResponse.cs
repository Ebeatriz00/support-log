using Application.Features.Solutions;

using Domain.Incidents;

namespace Application.Features.Incidents.GetIncident;

public sealed record NoteResponse(NoteKind Kind, string AuthorName, string? Text, DateTimeOffset CreatedAt);

public sealed record IncidentDetailResponse(
    Guid Id,
    string Code,
    string Title,
    string Description,
    string ModuleName,
    IncidentCategory Category,
    IncidentPriority Priority,
    IncidentChannel Channel,
    IncidentStatus Status,
    Requester Requester,
    string? AssigneeName,
    string? Solution,
    int? TimeSpentMinutes,
    DateTimeOffset CreatedAt,
    DateTimeOffset? ResolvedAt,
    IReadOnlyList<NoteResponse> Notes,
    IReadOnlyList<SolutionHit> SimilarSolutions,
    bool CanReopen);
