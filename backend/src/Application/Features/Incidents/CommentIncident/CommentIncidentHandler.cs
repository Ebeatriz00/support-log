using Application.Abstractions;

using FluentValidation;

namespace Application.Features.Incidents.CommentIncident;

public sealed record CommentRequest(string Text);

public sealed class CommentValidator : AbstractValidator<CommentRequest>
{
    public CommentValidator() => RuleFor(x => x.Text).NotEmpty().MaximumLength(2000);
}

public sealed class CommentIncidentHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
    : IncidentCommandHandler(db, currentUser, timeProvider)
{
    public Task Handle(Guid id, CommentRequest request, CancellationToken cancellationToken) =>
        Execute(id, (incident, userId, now) => incident.Comment(userId, request.Text, now), cancellationToken);
}
