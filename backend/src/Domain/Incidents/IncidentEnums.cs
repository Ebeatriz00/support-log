namespace Domain.Incidents;

public enum IncidentStatus
{
    Open,
    InProgress,
    Resolved
}

public enum IncidentPriority
{
    Low,
    Medium,
    High,
    Critical
}

public enum IncidentChannel
{
    Phone,
    WhatsApp,
    Email,
    Portal
}

public enum IncidentCategory
{
    Error,
    Question,
    Configuration,
    Access,
    Report
}

public enum NoteKind
{
    Comment,
    Assigned,
    Resolved,
    Reopened
}
