using FluentValidation;

namespace Application.Features.Incidents.CreateIncident;

public sealed class CreateIncidentValidator : AbstractValidator<CreateIncidentRequest>
{
    public CreateIncidentValidator()
    {
        RuleFor(x => x.Title).NotEmpty().MaximumLength(150);
        RuleFor(x => x.Description).NotEmpty().MaximumLength(4000);
        RuleFor(x => x.ModuleId).NotEmpty();
        RuleFor(x => x.Category).IsInEnum();
        RuleFor(x => x.Priority).IsInEnum();
        RuleFor(x => x.Channel).IsInEnum();
        RuleFor(x => x.RequesterName).NotEmpty().MaximumLength(100);
        RuleFor(x => x.RequesterArea).NotEmpty().MaximumLength(100);
    }
}
