using Domain.Common;
using Domain.Incidents;

namespace Domain.Tests.Incidents;

public sealed class IncidentTests
{
    private const string Solution = "Se regeneró el índice de stock desde el módulo de herramientas.";
    private static readonly DateTimeOffset Now = new(2026, 12, 1, 9, 0, 0, TimeSpan.Zero);
    private static readonly Guid Agent = Guid.NewGuid();

    private static Incident NewIncident() => new(
        "Stock no cuadra",
        "El kardex muestra un saldo distinto al reporte.",
        Guid.NewGuid(),
        IncidentCategory.Error,
        IncidentPriority.High,
        IncidentChannel.WhatsApp,
        new Requester("Carla Díaz", "Almacén"),
        Now);

    [Fact]
    public void Starts_open_without_assignee()
    {
        var incident = NewIncident();

        Assert.Equal(IncidentStatus.Open, incident.Status);
        Assert.Null(incident.AssigneeId);
    }

    [Fact]
    public void Assigning_moves_to_in_progress_and_logs_it()
    {
        var incident = NewIncident();

        incident.Assign(Agent, Now);

        Assert.Equal(IncidentStatus.InProgress, incident.Status);
        Assert.Equal(NoteKind.Assigned, incident.Notes.Single().Kind);
    }

    [Fact]
    public void Resolving_records_solution_time_and_assignee()
    {
        var incident = NewIncident();

        incident.Resolve(Agent, Solution, 25, Now.AddHours(3));

        Assert.Equal(IncidentStatus.Resolved, incident.Status);
        Assert.Equal(Agent, incident.AssigneeId);
        Assert.Equal(Now.AddHours(3), incident.ResolvedAt);
        Assert.Equal(25, incident.TimeSpentMinutes);
    }

    [Theory]
    [InlineData("Listo")]
    [InlineData("   ")]
    public void Rejects_solutions_too_short_to_be_reused(string solution) =>
        Assert.Throws<DomainException>(() => NewIncident().Resolve(Agent, solution, 10, Now));

    [Fact]
    public void Rejects_non_positive_time() =>
        Assert.Throws<DomainException>(() => NewIncident().Resolve(Agent, Solution, 0, Now));

    [Fact]
    public void Resolved_incident_cannot_be_assigned_or_resolved_again()
    {
        var incident = NewIncident();
        incident.Resolve(Agent, Solution, 10, Now);

        Assert.Throws<DomainException>(() => incident.Assign(Agent, Now));
        Assert.Throws<DomainException>(() => incident.Resolve(Agent, Solution, 10, Now));
    }

    [Fact]
    public void Reopening_clears_the_solution_and_keeps_history()
    {
        var incident = NewIncident();
        incident.Resolve(Agent, Solution, 10, Now);

        incident.Reopen(Agent, "El problema volvió a ocurrir", Now.AddDays(1));

        Assert.Equal(IncidentStatus.InProgress, incident.Status);
        Assert.Null(incident.Solution);
        Assert.Null(incident.ResolvedAt);
        Assert.Equal([NoteKind.Resolved, NoteKind.Reopened], incident.Notes.Select(n => n.Kind));
    }

    [Fact]
    public void Only_resolved_incidents_can_be_reopened() =>
        Assert.Throws<DomainException>(() => NewIncident().Reopen(Agent, "x", Now));

    [Fact]
    public void Comments_are_allowed_in_any_status()
    {
        var incident = NewIncident();
        incident.Resolve(Agent, Solution, 10, Now);

        incident.Comment(Agent, "El usuario confirmó la solución.", Now);

        Assert.Equal(NoteKind.Comment, incident.Notes[^1].Kind);
    }
}
