using Application.Abstractions;
using Application.Common;

using Domain.Incidents;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Incidents;

internal static class IncidentQueries
{
    public static async Task<Incident> GetIncidentAsync(this IAppDbContext db, Guid id, CancellationToken cancellationToken) =>
        await db.Incidents.SingleOrDefaultAsync(i => i.Id == id, cancellationToken)
        ?? throw new NotFoundException("Incident");
}
