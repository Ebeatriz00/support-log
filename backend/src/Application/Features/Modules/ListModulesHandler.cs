using Application.Abstractions;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Modules;

public sealed record ModuleResponse(Guid Id, string Name);

public sealed class ListModulesHandler(IAppDbContext db)
{
    public async Task<IReadOnlyList<ModuleResponse>> Handle(CancellationToken cancellationToken) =>
        await db.Modules.AsNoTracking().OrderBy(m => m.Name).Select(m => new ModuleResponse(m.Id, m.Name)).ToListAsync(cancellationToken);
}
