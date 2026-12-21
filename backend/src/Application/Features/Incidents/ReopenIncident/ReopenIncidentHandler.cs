using Application.Abstractions;

using FluentValidation;

namespace Application.Features.Incidents.ReopenIncident;

public sealed record ReopenRequest(string Reason);

public sealed class ReopenValidator : AbstractValidator<ReopenRequest>
{
    public ReopenValidator() => RuleFor(x => x.Reason).NotEmpty().MaximumLength(500);
}

public sealed class ReopenIncidentHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
    : IncidentCommandHandler(db, currentUser, timeProvider)
{
    public Task Handle(Guid id, ReopenRequest request, CancellationToken cancellationToken) =>
        Execute(id, (incident, userId, now) => incident.Reopen(userId, request.Reason, now), cancellationToken);
}
