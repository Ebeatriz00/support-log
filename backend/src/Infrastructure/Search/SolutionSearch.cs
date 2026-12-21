using System.Text.RegularExpressions;

using Application.Abstractions;
using Application.Features.Solutions;

using Domain.Incidents;

using Infrastructure.Persistence;
using Infrastructure.Persistence.Configurations;

using Microsoft.EntityFrameworkCore;

using NpgsqlTypes;

namespace Infrastructure.Search;

internal sealed partial class SolutionSearch(AppDbContext db) : ISolutionSearch
{
    public async Task<IReadOnlyList<SolutionHit>> SearchAsync(string text, SearchMode mode, int limit, Guid? excludeId, CancellationToken cancellationToken)
    {
        var words = Words().Matches(text).Select(m => m.Value).ToArray();
        if (words.Length == 0)
        {
            return [];
        }

        var terms = string.Join(mode == SearchMode.AnyWord ? " or " : " ", words);

        var rows = await db.Incidents.AsNoTracking()
            .Where(i => i.Status == IncidentStatus.Resolved && i.Id != excludeId)
            .Select(i => new
            {
                Incident = i,
                Vector = EF.Property<NpgsqlTsVector>(i, IncidentConfiguration.SearchVector),
                Query = EF.Functions.WebSearchToTsQuery(IncidentConfiguration.TextSearchConfig, terms)
            })
            .Where(x => x.Vector.Matches(x.Query))
            .Select(x => new { x.Incident, Rank = x.Vector.Rank(x.Query) })
            .OrderByDescending(x => x.Rank)
            .Take(limit)
            .Join(db.Modules, x => x.Incident.ModuleId, m => m.Id, (x, m) => new
            {
                x.Incident.Id,
                x.Incident.Number,
                x.Incident.Title,
                ModuleName = m.Name,
                x.Incident.Solution,
                x.Incident.ResolvedAt,
                x.Rank
            })
            .ToListAsync(cancellationToken);

        return [.. rows
            .OrderByDescending(r => r.Rank)
            .Select(r => new SolutionHit(r.Id, Incident.FormatCode(r.Number), r.Title, r.ModuleName, r.Solution!, r.ResolvedAt!.Value, r.Rank))];
    }

    [GeneratedRegex(@"[\p{L}\p{N}]{3,}")]
    private static partial Regex Words();
}
