using Application.Abstractions;

using Domain.Incidents;
using Domain.Modules;
using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options), IAppDbContext
{
    public DbSet<User> Users => Set<User>();
    public DbSet<SystemModule> Modules => Set<SystemModule>();
    public DbSet<Incident> Incidents => Set<Incident>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.HasSequence<int>(Configurations.IncidentConfiguration.NumberSequence);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
    }

    protected override void ConfigureConventions(ModelConfigurationBuilder configurationBuilder)
    {
        configurationBuilder.Properties<Role>().HaveConversion<string>().HaveMaxLength(20);
        configurationBuilder.Properties<IncidentStatus>().HaveConversion<string>().HaveMaxLength(20);
        configurationBuilder.Properties<IncidentPriority>().HaveConversion<string>().HaveMaxLength(20);
        configurationBuilder.Properties<IncidentChannel>().HaveConversion<string>().HaveMaxLength(20);
        configurationBuilder.Properties<IncidentCategory>().HaveConversion<string>().HaveMaxLength(20);
        configurationBuilder.Properties<NoteKind>().HaveConversion<string>().HaveMaxLength(20);
    }
}
