using Domain.Common;

namespace Domain.Incidents;

public sealed class Incident
{
    public const int MinimumSolutionLength = 20;

    private readonly List<IncidentNote> notes = [];

    private Incident()
    {
    }

    public Incident(
        string title,
        string description,
        Guid moduleId,
        IncidentCategory category,
        IncidentPriority priority,
        IncidentChannel channel,
        Requester requester,
        DateTimeOffset now)
    {
        Id = Guid.CreateVersion7();
        Title = Guard.Required(title, "el título");
        Description = Guard.Required(description, "la descripción");
        ModuleId = moduleId;
        Category = category;
        Priority = priority;
        Channel = channel;
        Requester = requester;
        Status = IncidentStatus.Open;
        CreatedAt = now;
        UpdatedAt = now;
    }

    public Guid Id { get; private set; }
    public int Number { get; private set; }
    public string Title { get; private set; } = string.Empty;
    public string Description { get; private set; } = string.Empty;
    public Guid ModuleId { get; private set; }
    public IncidentCategory Category { get; private set; }
    public IncidentPriority Priority { get; private set; }
    public IncidentChannel Channel { get; private set; }
    public Requester Requester { get; private set; } = null!;
    public IncidentStatus Status { get; private set; }
    public Guid? AssigneeId { get; private set; }
    public string? Solution { get; private set; }
    public int? TimeSpentMinutes { get; private set; }
    public DateTimeOffset CreatedAt { get; private set; }
    public DateTimeOffset? ResolvedAt { get; private set; }
    public DateTimeOffset UpdatedAt { get; private set; }
    public IReadOnlyList<IncidentNote> Notes => notes;

    public string Code => FormatCode(Number);

    public static string FormatCode(int number) => $"INC-{number:D5}";

    public void Assign(Guid userId, DateTimeOffset now)
    {
        EnsureNotResolved();
        AssigneeId = userId;
        Status = IncidentStatus.InProgress;
        AddNote(NoteKind.Assigned, userId, null, now);
    }

    public void Comment(Guid authorId, string text, DateTimeOffset now) =>
        AddNote(NoteKind.Comment, authorId, Guard.Required(text, "el comentario"), now);

    public void Resolve(Guid userId, string solution, int timeSpentMinutes, DateTimeOffset now)
    {
        EnsureNotResolved();
        if (string.IsNullOrWhiteSpace(solution) || solution.Trim().Length < MinimumSolutionLength)
        {
            throw new DomainException($"La solución debe tener al menos {MinimumSolutionLength} caracteres para que otros puedan reutilizarla.");
        }

        AssigneeId ??= userId;
        Solution = solution.Trim();
        TimeSpentMinutes = (int)Guard.Positive(timeSpentMinutes, "El tiempo invertido");
        Status = IncidentStatus.Resolved;
        ResolvedAt = now;
        AddNote(NoteKind.Resolved, userId, Solution, now);
    }

    public void Reopen(Guid userId, string reason, DateTimeOffset now)
    {
        if (Status != IncidentStatus.Resolved)
        {
            throw new DomainException("Solo se reabren los casos resueltos.");
        }

        Status = IncidentStatus.InProgress;
        Solution = null;
        TimeSpentMinutes = null;
        ResolvedAt = null;
        AddNote(NoteKind.Reopened, userId, Guard.Required(reason, "el motivo"), now);
    }

    private void AddNote(NoteKind kind, Guid authorId, string? text, DateTimeOffset now)
    {
        notes.Add(new IncidentNote(kind, authorId, text, now));
        UpdatedAt = now;
    }

    private void EnsureNotResolved()
    {
        if (Status == IncidentStatus.Resolved)
        {
            throw new DomainException("El caso ya está resuelto. Primero hay que reabrirlo.");
        }
    }
}
