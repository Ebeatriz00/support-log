using Application.Abstractions;

using Domain.Modules;
using Domain.Users;

using Infrastructure.Persistence.Seed;

using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence;

public sealed class DatabaseInitializer(AppDbContext db, IPasswordHasher passwordHasher, TimeProvider timeProvider)
{
    public const string DemoPassword = DemoUsers.Password;

    public async Task InitializeAsync(CancellationToken cancellationToken = default)
    {
        await db.Database.MigrateAsync(cancellationToken);

        if (await db.Users.AnyAsync(cancellationToken))
        {
            return;
        }

        var users = DemoUsers.All.Select(u => CreateUser(u.Email, u.FullName, u.Role)).ToList();
        var modules = DemoIncidents.Modules.Select(name => new SystemModule(name)).ToList();

        db.Users.AddRange(users);
        db.Modules.AddRange(modules);
        db.Incidents.AddRange(DemoIncidents.Create(modules, users, timeProvider.GetUtcNow()));
        await db.SaveChangesAsync(cancellationToken);
    }

    private User CreateUser(string email, string fullName, Role role)
    {
        var user = new User(email, fullName, role);
        user.SetPasswordHash(passwordHasher.Hash(user, DemoUsers.Password));
        return user;
    }
}
