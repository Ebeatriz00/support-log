using Domain.Incidents;
using Domain.Modules;
using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Application.Abstractions;

public interface IAppDbContext
{
    DbSet<User> Users { get; }
    DbSet<SystemModule> Modules { get; }
    DbSet<Incident> Incidents { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
