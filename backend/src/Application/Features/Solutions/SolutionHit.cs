namespace Application.Features.Solutions;

public sealed record SolutionHit(Guid IncidentId, string Code, string Title, string ModuleName, string Solution, DateTimeOffset ResolvedAt, float Rank);
