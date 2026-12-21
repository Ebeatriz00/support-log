using Application.Abstractions;

using Domain.Incidents;
using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Incidents.GetIncident;

public sealed class GetIncidentHandler(IAppDbContext db, ISolutionSearch search, ICurrentUser currentUser)
{
    private const int SimilarLimit = 3;

    public async Task<IncidentDetailResponse> Handle(Guid id, CancellationToken cancellationToken)
    {
        var incident = await db.GetIncidentAsync(id, cancellationToken);
        var moduleName = await db.Modules.Where(m => m.Id == incident.ModuleId).Select(m => m.Name).SingleAsync(cancellationToken);
        var userIds = incident.Notes.Select(n => n.AuthorId).Append(incident.AssigneeId ?? Guid.Empty).ToHashSet();
        var names = await db.Users.Where(u => userIds.Contains(u.Id)).ToDictionaryAsync(u => u.Id, u => u.FullName, cancellationToken);
        var similar = await search.SearchAsync(incident.Title, SearchMode.AnyWord, SimilarLimit, incident.Id, cancellationToken);

        return new IncidentDetailResponse(
            incident.Id,
            incident.Code,
            incident.Title,
            incident.Description,
            moduleName,
            incident.Category,
            incident.Priority,
            incident.Channel,
            incident.Status,
            incident.Requester,
            incident.AssigneeId is { } assignee ? names[assignee] : null,
            incident.Solution,
            incident.TimeSpentMinutes,
            incident.CreatedAt,
            incident.ResolvedAt,
            [.. incident.Notes.OrderBy(n => n.CreatedAt).Select(n => new NoteResponse(n.Kind, names[n.AuthorId], n.Text, n.CreatedAt))],
            similar,
            incident.Status == IncidentStatus.Resolved && currentUser.Role.CanReopenIncidents());
    }
}
