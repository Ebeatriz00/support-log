using Application.Abstractions;

using Domain.Incidents;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Dashboard;

public sealed class GetDashboardHandler(IAppDbContext db, TimeProvider timeProvider)
{
    private const int PeriodDays = 30;
    private const int DailyDays = 14;

    public async Task<DashboardResponse> Handle(CancellationToken cancellationToken)
    {
        var today = DateOnly.FromDateTime(timeProvider.GetUtcNow().UtcDateTime);
        var since = timeProvider.GetUtcNow().AddDays(-PeriodDays);

        var facts = await db.Incidents.AsNoTracking()
            .Where(i => i.Status != IncidentStatus.Resolved || i.ResolvedAt >= since)
            .Select(i => new IncidentFact(i.ModuleId, i.Category, i.Status, i.CreatedAt, i.ResolvedAt))
            .ToListAsync(cancellationToken);
        var modules = await db.Modules.AsNoTracking().ToDictionaryAsync(m => m.Id, m => m.Name, cancellationToken);
        var resolved = facts.Where(f => f.Status == IncidentStatus.Resolved).ToList();

        return new DashboardResponse(
            facts.Count(f => f.Status == IncidentStatus.Open),
            facts.Count(f => f.Status == IncidentStatus.InProgress),
            resolved.Count,
            resolved.Count == 0 ? null : Math.Round(resolved.Average(f => (f.ResolvedAt!.Value - f.CreatedAt).TotalHours), 1),
            PeriodDays,
            [.. facts.GroupBy(f => modules[f.ModuleId])
                .Select(g => new ModuleLoad(g.Key, g.Count(f => f.Status != IncidentStatus.Resolved), g.Count(f => f.Status == IncidentStatus.Resolved)))
                .OrderByDescending(m => m.Pending + m.Resolved)],
            [.. facts.GroupBy(f => f.Category)
                .Select(g => new CountByLabel(g.Key.ToString(), g.Count()))
                .OrderByDescending(c => c.Count)],
            Daily(facts, today));
    }

    private static List<DailyCount> Daily(List<IncidentFact> facts, DateOnly today) =>
        [.. Enumerable.Range(0, DailyDays)
            .Select(offset => today.AddDays(offset - DailyDays + 1))
            .Select(day => new DailyCount(
                day,
                facts.Count(f => DateOnly.FromDateTime(f.CreatedAt.UtcDateTime) == day),
                facts.Count(f => f.ResolvedAt is { } at && DateOnly.FromDateTime(at.UtcDateTime) == day)))];
}
