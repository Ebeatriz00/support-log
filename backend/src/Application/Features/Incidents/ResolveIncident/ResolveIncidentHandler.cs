using Application.Abstractions;

using Domain.Incidents;

using FluentValidation;

namespace Application.Features.Incidents.ResolveIncident;

public sealed record ResolveRequest(string Solution, int TimeSpentMinutes);

public sealed class ResolveValidator : AbstractValidator<ResolveRequest>
{
    public ResolveValidator()
    {
        RuleFor(x => x.Solution).NotEmpty().MinimumLength(Incident.MinimumSolutionLength).MaximumLength(4000);
        RuleFor(x => x.TimeSpentMinutes).InclusiveBetween(1, 10_000);
    }
}

public sealed class ResolveIncidentHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
    : IncidentCommandHandler(db, currentUser, timeProvider)
{
    public Task Handle(Guid id, ResolveRequest request, CancellationToken cancellationToken) =>
        Execute(id, (incident, userId, now) => incident.Resolve(userId, request.Solution, request.TimeSpentMinutes, now), cancellationToken);
}
