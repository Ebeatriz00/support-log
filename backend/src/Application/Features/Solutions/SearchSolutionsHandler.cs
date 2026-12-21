using Application.Abstractions;

namespace Application.Features.Solutions;

public sealed class SearchSolutionsHandler(ISolutionSearch search)
{
    private const int Limit = 20;

    public async Task<IReadOnlyList<SolutionHit>> Handle(string? text, CancellationToken cancellationToken) =>
        string.IsNullOrWhiteSpace(text)
            ? []
            : await search.SearchAsync(text, SearchMode.AllWords, Limit, null, cancellationToken);
}
