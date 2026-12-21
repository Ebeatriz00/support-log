using Domain.Incidents;
using Domain.Modules;
using Domain.Users;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

using NpgsqlTypes;

namespace Infrastructure.Persistence.Configurations;

internal sealed class IncidentConfiguration : IEntityTypeConfiguration<Incident>
{
    public const string SearchVector = "SearchVector";
    public const string TextSearchConfig = "spanish";
    public const string NumberSequence = "incident_numbers";

    public void Configure(EntityTypeBuilder<Incident> builder)
    {
        builder.ToTable("incidents");
        builder.Property(i => i.Number).HasDefaultValueSql($"nextval('{NumberSequence}')");
        builder.HasIndex(i => i.Number).IsUnique();
        builder.Ignore(i => i.Code);
        builder.Property(i => i.Title).HasMaxLength(150);
        builder.Property(i => i.Description).HasMaxLength(4000);
        builder.Property(i => i.Solution).HasMaxLength(4000);
        builder.Property<uint>("RowVersion").HasColumnName("xmin").IsRowVersion();
        builder.HasIndex(i => new { i.Status, i.CreatedAt });

        builder.ComplexProperty(i => i.Requester, requester =>
        {
            requester.Property(r => r.Name).HasMaxLength(100);
            requester.Property(r => r.Area).HasMaxLength(100);
        });

        builder.HasOne<SystemModule>().WithMany().HasForeignKey(i => i.ModuleId);
        builder.HasOne<User>().WithMany().HasForeignKey(i => i.AssigneeId);

        builder.Property<NpgsqlTsVector>(SearchVector).HasComputedColumnSql(
            $"to_tsvector('{TextSearchConfig}', title || ' ' || description || ' ' || coalesce(solution, ''))",
            stored: true);
        builder.HasIndex(SearchVector).HasMethod("GIN");

        builder.OwnsMany(i => i.Notes, note =>
        {
            note.ToTable("incident_notes");
            note.WithOwner().HasForeignKey("IncidentId");
            note.HasKey(n => n.Id);
            note.Property(n => n.Id).ValueGeneratedNever();
            note.Property(n => n.Text).HasMaxLength(4000);
            note.HasOne<User>().WithMany().HasForeignKey(n => n.AuthorId);
        });
    }
}
