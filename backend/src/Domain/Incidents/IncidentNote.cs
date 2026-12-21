namespace Domain.Incidents;

public sealed class IncidentNote
{
    private IncidentNote()
    {
    }

    internal IncidentNote(NoteKind kind, Guid authorId, string? text, DateTimeOffset createdAt)
    {
        Id = Guid.CreateVersion7();
        Kind = kind;
        AuthorId = authorId;
        Text = text?.Trim();
        CreatedAt = createdAt;
    }

    public Guid Id { get; private set; }
    public NoteKind Kind { get; private set; }
    public Guid AuthorId { get; private set; }
    public string? Text { get; private set; }
    public DateTimeOffset CreatedAt { get; private set; }
}
