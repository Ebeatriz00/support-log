using Application.Abstractions;

using Domain.Incidents;

namespace Application.Features.Incidents;

public abstract class IncidentCommandHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
{
    protected async Task Execute(Guid id, Action<Incident, Guid, DateTimeOffset> action, CancellationToken cancellationToken)
    {
        var incident = await db.GetIncidentAsync(id, cancellationToken);
        action(incident, currentUser.Id, timeProvider.GetUtcNow());
        await db.SaveChangesAsync(cancellationToken);
    }
}
