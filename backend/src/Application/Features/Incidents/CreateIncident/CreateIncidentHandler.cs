using Application.Abstractions;
using Application.Common;

using Domain.Incidents;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Incidents.CreateIncident;

public sealed class CreateIncidentHandler(IAppDbContext db, TimeProvider timeProvider)
{
    public async Task<CreateIncidentResponse> Handle(CreateIncidentRequest request, CancellationToken cancellationToken)
    {
        if (!await db.Modules.AnyAsync(m => m.Id == request.ModuleId, cancellationToken))
        {
            throw new NotFoundException("el módulo");
        }

        var incident = new Incident(
            request.Title,
            request.Description,
            request.ModuleId,
            request.Category,
            request.Priority,
            request.Channel,
            new Requester(request.RequesterName, request.RequesterArea),
            timeProvider.GetUtcNow());

        db.Incidents.Add(incident);
        await db.SaveChangesAsync(cancellationToken);
        return new CreateIncidentResponse(incident.Id, incident.Code);
    }
}
