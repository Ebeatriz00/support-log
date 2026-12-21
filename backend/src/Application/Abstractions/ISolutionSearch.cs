using Application.Features.Solutions;

namespace Application.Abstractions;

public interface ISolutionSearch
{
    Task<IReadOnlyList<SolutionHit>> SearchAsync(string text, SearchMode mode, int limit, Guid? excludeId, CancellationToken cancellationToken);
}

public enum SearchMode
{
    AllWords,
    AnyWord
}
