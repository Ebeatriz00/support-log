using Domain.Common;

namespace Domain.Modules;

public sealed class SystemModule
{
    private SystemModule()
    {
    }

    public SystemModule(string name)
    {
        Id = Guid.CreateVersion7();
        Name = Guard.Required(name, "el nombre del módulo");
    }

    public Guid Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
}
