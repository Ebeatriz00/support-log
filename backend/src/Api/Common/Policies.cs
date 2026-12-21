using Domain.Users;

namespace Api.Common;

internal static class Policies
{
    public const string CanReopenIncidents = nameof(CanReopenIncidents);

    public static IServiceCollection AddPolicies(this IServiceCollection services)
    {
        services.AddAuthorizationBuilder()
            .AddPolicy(CanReopenIncidents, policy => policy.RequireRole(Enum.GetValues<Role>().Where(r => r.CanReopenIncidents()).Select(r => r.ToString())));
        return services;
    }
}
