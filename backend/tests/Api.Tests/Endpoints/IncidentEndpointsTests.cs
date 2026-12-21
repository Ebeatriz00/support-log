using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;

using Application.Common;
using Application.Features.Dashboard;
using Application.Features.Incidents.CommentIncident;
using Application.Features.Incidents.CreateIncident;
using Application.Features.Incidents.GetIncident;
using Application.Features.Incidents.ListIncidents;
using Application.Features.Incidents.ReopenIncident;
using Application.Features.Incidents.ResolveIncident;
using Application.Features.Modules;
using Application.Features.Solutions;

using Domain.Incidents;

namespace Api.Tests.Endpoints;

public sealed class IncidentEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    private const string Solution = "Se reasignó la serie al punto de venta y se emitió el comprobante.";
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web) { Converters = { new JsonStringEnumConverter() } };

    [Fact]
    public async Task Lists_incidents_paged_and_filtered()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");

        var page = await client.GetFromJsonAsync<PagedResult<IncidentSummary>>(new Uri("/api/incidents?status=Resolved&pageSize=5", UriKind.Relative), Json);

        Assert.Equal(5, page!.Items.Count);
        Assert.True(page.Total > 5);
        Assert.All(page.Items, i => Assert.Equal(IncidentStatus.Resolved, i.Status));
    }

    [Fact]
    public async Task Rejects_invalid_page_size()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");

        var response = await client.GetAsync(new Uri("/api/incidents?pageSize=500", UriKind.Relative));

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Runs_the_full_support_flow()
    {
        var agent = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var id = await CreateIncidentAsync(agent);

        await agent.PostAsync(new Uri($"/api/incidents/{id}/assign", UriKind.Relative), null);
        await agent.PostAsJsonAsync($"/api/incidents/{id}/comments", new CommentRequest("Se revisó la configuración."));
        var resolved = await agent.PostAsJsonAsync($"/api/incidents/{id}/resolve", new ResolveRequest(Solution, 15));
        var detail = await GetAsync(agent, id);

        Assert.Equal(HttpStatusCode.NoContent, resolved.StatusCode);
        Assert.Equal(IncidentStatus.Resolved, detail.Status);
        Assert.Equal("Lucía Ramos", detail.AssigneeName);
        Assert.Equal([NoteKind.Assigned, NoteKind.Comment, NoteKind.Resolved], detail.Notes.Select(n => n.Kind));
        Assert.False(detail.CanReopen);
    }

    [Fact]
    public async Task Requires_a_reusable_solution()
    {
        var agent = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var id = await CreateIncidentAsync(agent);

        var response = await agent.PostAsJsonAsync($"/api/incidents/{id}/resolve", new ResolveRequest("Listo", 5));

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Only_supervisors_can_reopen()
    {
        var agent = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var supervisor = await factory.CreateAuthenticatedClientAsync("approver@demo.com");
        var id = await CreateIncidentAsync(agent);
        await agent.PostAsJsonAsync($"/api/incidents/{id}/resolve", new ResolveRequest(Solution, 15));

        var byAgent = await agent.PostAsJsonAsync($"/api/incidents/{id}/reopen", new ReopenRequest("Volvió a fallar"));
        var bySupervisor = await supervisor.PostAsJsonAsync($"/api/incidents/{id}/reopen", new ReopenRequest("Volvió a fallar"));

        Assert.Equal(HttpStatusCode.Forbidden, byAgent.StatusCode);
        Assert.Equal(HttpStatusCode.NoContent, bySupervisor.StatusCode);
        Assert.Equal(IncidentStatus.InProgress, (await GetAsync(supervisor, id)).Status);
    }

    [Fact]
    public async Task Searches_solutions_with_spanish_stemming()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");

        var hits = await client.GetFromJsonAsync<SolutionHit[]>(new Uri("/api/solutions?q=facturas serie", UriKind.Relative));

        Assert.NotEmpty(hits!);
        Assert.Contains(hits!, h => h.Title.Contains("serie", StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public async Task Suggests_similar_solved_incidents()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");

        var detail = await GetAsync(client, await CreateIncidentAsync(client));

        Assert.NotEmpty(detail.SimilarSolutions);
    }

    [Fact]
    public async Task Returns_dashboard_metrics()
    {
        var client = await factory.CreateAuthenticatedClientAsync("approver@demo.com");

        var dashboard = await client.GetFromJsonAsync<DashboardResponse>(new Uri("/api/dashboard", UriKind.Relative));

        Assert.True(dashboard!.ResolvedInPeriod > 0);
        Assert.NotNull(dashboard.AverageResolutionHours);
        Assert.Equal(14, dashboard.Daily.Count);
        Assert.NotEmpty(dashboard.ByModule);
    }

    private static async Task<Guid> CreateIncidentAsync(HttpClient client)
    {
        var modules = await client.GetFromJsonAsync<ModuleResponse[]>(new Uri("/api/modules", UriKind.Relative));
        var request = new CreateIncidentRequest(
            "No se puede emitir factura por serie",
            "El punto de venta nuevo muestra error de serie al facturar.",
            modules!.Single(m => m.Name == "Ventas").Id,
            IncidentCategory.Error,
            IncidentPriority.High,
            IncidentChannel.Phone,
            "Rosa Medina",
            "Ventas");

        var response = await client.PostAsJsonAsync("/api/incidents", request, Json);
        response.EnsureSuccessStatusCode();
        return (await response.Content.ReadFromJsonAsync<CreateIncidentResponse>())!.Id;
    }

    private static async Task<IncidentDetailResponse> GetAsync(HttpClient client, Guid id) =>
        (await client.GetFromJsonAsync<IncidentDetailResponse>(new Uri($"/api/incidents/{id}", UriKind.Relative), Json))!;
}
