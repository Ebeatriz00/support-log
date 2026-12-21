using Domain.Incidents;

namespace Application.Features.Dashboard;

public sealed record CountByLabel(string Label, int Count);

public sealed record ModuleLoad(string Module, int Pending, int Resolved);

public sealed record DailyCount(DateOnly Date, int Opened, int Resolved);

public sealed record DashboardResponse(
    int Open,
    int InProgress,
    int ResolvedInPeriod,
    double? AverageResolutionHours,
    int PeriodDays,
    IReadOnlyList<ModuleLoad> ByModule,
    IReadOnlyList<CountByLabel> ByCategory,
    IReadOnlyList<DailyCount> Daily);

internal sealed record IncidentFact(Guid ModuleId, IncidentCategory Category, IncidentStatus Status, DateTimeOffset CreatedAt, DateTimeOffset? ResolvedAt);
