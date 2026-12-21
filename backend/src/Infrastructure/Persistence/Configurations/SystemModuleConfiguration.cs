using Domain.Modules;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Persistence.Configurations;

internal sealed class SystemModuleConfiguration : IEntityTypeConfiguration<SystemModule>
{
    public void Configure(EntityTypeBuilder<SystemModule> builder)
    {
        builder.ToTable("modules");
        builder.Property(m => m.Name).HasMaxLength(80);
        builder.HasIndex(m => m.Name).IsUnique();
    }
}
