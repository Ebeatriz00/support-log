# Soporta · Bitácora de mesa de ayuda

Registro y análisis de las atenciones de soporte a un ERP: cada incidencia se registra, se atiende y se resuelve con una solución reutilizable. Antes de atender un caso nuevo, el agente ve soluciones de casos parecidos.

> Demo de portafolio con datos ficticios, reconstruida desde cero.

**Demo:** https://support-log.erika-fasanando.com · **API:** https://api-support-log.erika-fasanando.com/scalar

| Usuario | Rol | Puede |
|---|---|---|
| `user@demo.com` | Agente | Registrar, tomar, comentar y resolver incidencias |
| `approver@demo.com` | Supervisor | Lo anterior y reabrir incidencias resueltas |
| `admin@demo.com` | Administrador | Igual que supervisor |

Contraseña: `Demo123!`

## Qué muestra

- **Búsqueda full-text en PostgreSQL** (`tsvector` generado + índice GIN, diccionario español): "facturas" encuentra "factura"; las sugerencias de casos similares usan la misma búsqueda.
- **Ciclo de vida en el dominio:** abierta → en atención → resuelta → reabierta, con historial automático. No se puede resolver sin una solución de al menos 20 caracteres.
- **Listado paginado** con filtros por estado, prioridad, módulo y texto.
- **Panel de métricas:** pendientes, resueltas en 30 días, tiempo medio de resolución, carga por módulo y categoría, y tendencia de 14 días. Cada gráfico tiene leyenda, tooltip accesible por teclado y vista de tabla.
- **Permisos por rol** en el backend (solo supervisores reabren).

## Arquitectura

```mermaid
flowchart LR
    Web[React SPA] -->|JWT| Api
    subgraph Backend [.NET 10]
        Api --> Infrastructure
        Infrastructure --> Application
        Application --> Domain
    end
    Infrastructure --> DB[(PostgreSQL<br/>tsvector + GIN)]
```

```
backend/src/Domain/Incidents        Incident (agregado), IncidentNote, Requester
backend/src/Application/Features
  Incidents/   List, Get, Create, Assign, Comment, Resolve, Reopen
  Solutions/   SearchSolutions (puerto ISolutionSearch)
  Dashboard/   GetDashboard
backend/src/Infrastructure/Search   SolutionSearch (adaptador full-text de PostgreSQL)
frontend/src/shared/charts          BarList, ColumnChart, Legend, Tooltip, DataTable
```

Decisiones en [`docs/adr`](docs/adr).

## Ejecutar en local

```bash
docker compose up -d db
cd backend && dotnet run --project src/Api
cd frontend && cp .env.example .env && pnpm install && pnpm dev
```

Con un PostgreSQL propio: `dotnet user-secrets set ConnectionStrings:Database "<cadena>" --project backend/src/Api`.

## Pruebas

```bash
cd backend && dotnet test
cd frontend && pnpm test
```

- `Domain.Tests`: transiciones de estado, validación de la solución, reapertura e historial.
- `Api.Tests`: flujo completo contra PostgreSQL real, paginación, permisos, búsqueda en español, casos similares y métricas.
