using Application.Abstractions;
using Application.Common;

using Domain.Incidents;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Incidents.ListIncidents;

public sealed class ListIncidentsHandler(IAppDbContext db)
{
    public async Task<PagedResult<IncidentSummary>> Handle(ListIncidentsQuery query, CancellationToken cancellationToken)
    {
        var incidents = db.Incidents.AsNoTracking()
            .Where(i => query.Status == null || i.Status == query.Status)
            .Where(i => query.Priority == null || i.Priority == query.Priority)
            .Where(i => query.ModuleId == null || i.ModuleId == query.ModuleId);

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var term = query.Search.Trim().ToLower();
            incidents = incidents.Where(i => i.Title.ToLower().Contains(term) || i.Requester.Name.ToLower().Contains(term));
        }

        var page = await incidents
            .OrderByDescending(i => i.CreatedAt)
            .Join(db.Modules, i => i.ModuleId, m => m.Id, (i, m) => new { Incident = i, ModuleName = m.Name })
            .GroupJoin(db.Users, x => x.Incident.AssigneeId, u => u.Id, (x, users) => new { x.Incident, x.ModuleName, users })
            .SelectMany(x => x.users.DefaultIfEmpty(), (x, assignee) => new
            {
                x.Incident.Id,
                x.Incident.Number,
                x.Incident.Title,
                x.ModuleName,
                x.Incident.Category,
                x.Incident.Priority,
                x.Incident.Status,
                RequesterName = x.Incident.Requester.Name,
                AssigneeName = assignee == null ? null : assignee.FullName,
                x.Incident.CreatedAt
            })
            .ToPagedAsync(query.Page, query.PageSize, cancellationToken);

        return new PagedResult<IncidentSummary>(
            [.. page.Items.Select(r => new IncidentSummary(
                r.Id,
                Incident.FormatCode(r.Number),
                r.Title,
                r.ModuleName,
                r.Category,
                r.Priority,
                r.Status,
                r.RequesterName,
                r.AssigneeName,
                r.CreatedAt))],
            page.Page,
            page.PageSize,
            page.Total);
    }
}
