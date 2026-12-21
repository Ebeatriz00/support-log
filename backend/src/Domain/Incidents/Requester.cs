using Domain.Common;

namespace Domain.Incidents;

public sealed record Requester
{
    public Requester(string name, string area)
    {
        Name = Guard.Required(name, nameof(Name));
        Area = Guard.Required(area, nameof(Area));
    }

    public string Name { get; init; }
    public string Area { get; init; }
}
