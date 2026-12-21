using Application.Abstractions;

namespace Application.Features.Incidents.AssignIncident;

public sealed class AssignIncidentHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
    : IncidentCommandHandler(db, currentUser, timeProvider)
{
    public Task Handle(Guid id, CancellationToken cancellationToken) =>
        Execute(id, (incident, userId, now) => incident.Assign(userId, now), cancellationToken);
}
