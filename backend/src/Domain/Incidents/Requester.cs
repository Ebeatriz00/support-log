using Domain.Common;

namespace Domain.Incidents;

public sealed record Requester
{
    public Requester(string name, string area)
    {
        Name = Guard.Required(name, "el nombre del solicitante");
        Area = Guard.Required(area, "el área del solicitante");
    }

    public string Name { get; init; }
    public string Area { get; init; }
}
