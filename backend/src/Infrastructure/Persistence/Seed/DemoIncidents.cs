using Domain.Incidents;
using Domain.Modules;
using Domain.Users;

namespace Infrastructure.Persistence.Seed;

internal static class DemoIncidents
{
    private sealed record Template(string Module, IncidentCategory Category, string Title, string Description, string Solution);

    public static readonly string[] Modules = ["Almacén", "Compras", "Ventas", "Finanzas", "Planillas", "Logística", "Accesos"];

    private static readonly Template[] Templates =
    [
        new("Almacén", IncidentCategory.Error, "Kardex no coincide con el stock físico", "Al cerrar el inventario mensual, el saldo del kardex del producto difiere del conteo físico.", "Había transferencias sin confirmar en el almacén destino. Se confirmaron las guías pendientes y se recalculó el kardex desde Herramientas > Recalcular saldos."),
        new("Almacén", IncidentCategory.Error, "No permite registrar salida por stock negativo", "Al registrar la salida de materiales el sistema indica stock insuficiente, pero el producto sí tiene stock.", "El ingreso de compra tenía fecha posterior a la salida. Se corrigió la fecha del ingreso y la salida se registró sin problema."),
        new("Almacén", IncidentCategory.Question, "Cómo exportar el kardex valorizado a Excel", "El usuario necesita el kardex valorizado del mes en Excel para auditoría.", "Desde Reportes > Kardex valorizado se filtra por producto y periodo y se usa el botón Exportar. Se envió una guía paso a paso al usuario."),
        new("Almacén", IncidentCategory.Configuration, "Configurar alerta de stock mínimo", "Compras solicita recibir un aviso cuando un insumo crítico baje de su stock mínimo.", "Se configuró el stock mínimo por producto y se activó la notificación diaria por correo para el área de compras."),
        new("Compras", IncidentCategory.Error, "Orden de compra no pasa a aprobada", "La orden de compra queda pendiente aunque el jefe de área ya la aprobó.", "El aprobador tenía un límite de monto menor al total de la orden. Se ajustó su nivel de aprobación según la política de compras."),
        new("Compras", IncidentCategory.Error, "Proveedor no aparece al crear orden de compra", "Al buscar el proveedor por RUC en la orden de compra no aparece en la lista.", "El proveedor estaba registrado pero inactivo. Se activó desde el maestro de proveedores y se validó su RUC."),
        new("Ventas", IncidentCategory.Error, "Error al emitir factura: serie no configurada", "Al emitir una factura desde el nuevo punto de venta aparece el mensaje de serie no configurada.", "El punto de venta no tenía una serie de facturas asignada. Se asignó la serie desde Configuración > Series y se emitió la factura."),
        new("Ventas", IncidentCategory.Error, "Precio de lista no se aplica al pedido", "Los pedidos de un cliente mayorista salen con precio público en lugar de su lista especial.", "El cliente tenía asignada una lista de precios vencida. Se actualizó la vigencia de la lista y se recalculó el pedido."),
        new("Ventas", IncidentCategory.Report, "Reporte de ventas por vendedor muestra montos con IGV", "Gerencia necesita el reporte de ventas por vendedor sin impuestos.", "El reporte tiene un parámetro para mostrar el valor de venta sin IGV. Se activó y se guardó como vista predeterminada del usuario."),
        new("Finanzas", IncidentCategory.Error, "Tipo de cambio del día no cargado", "Los asientos en dólares se generan con tipo de cambio cero.", "La carga automática del tipo de cambio falló por feriado. Se registró manualmente el tipo de cambio del día y se reprocesaron los asientos."),
        new("Finanzas", IncidentCategory.Error, "Asiento de cierre descuadrado", "El asiento de cierre mensual muestra una diferencia de céntimos entre debe y haber.", "Faltaba configurar la cuenta de diferencia por redondeo. Se configuró la cuenta y se regeneró el asiento de cierre."),
        new("Finanzas", IncidentCategory.Report, "Reporte de cuentas por pagar no muestra facturas", "Algunas facturas registradas no aparecen en el reporte de cuentas por pagar.", "El filtro por fecha de vencimiento excluía facturas sin vencimiento. Se generó el reporte por fecha de emisión y se corrigieron las facturas sin vencimiento."),
        new("Planillas", IncidentCategory.Error, "Boleta de pago con descuento de pensión duplicado", "La boleta de un trabajador muestra dos descuentos de pensión en el mismo periodo.", "El trabajador tenía dos registros de afiliación activos. Se cerró el registro antiguo y se recalculó la planilla del periodo."),
        new("Planillas", IncidentCategory.Error, "No se puede cerrar el periodo de planilla", "El sistema indica que hay trabajadores con conceptos pendientes al intentar cerrar el periodo.", "Tres trabajadores tenían horas extra sin aprobar. Se aprobaron desde el módulo de asistencia y el cierre se completó."),
        new("Logística", IncidentCategory.Error, "Guía de remisión rechazada por placa inválida", "La guía electrónica es rechazada indicando que la placa del vehículo es inválida.", "La placa estaba registrada con guion. Se corrigió el formato en el maestro de vehículos y se reenvió la guía."),
        new("Logística", IncidentCategory.Question, "No se puede anular guía de remisión", "El usuario intenta anular una guía emitida por error y el botón está deshabilitado.", "La guía ya tenía una factura asociada. Primero se emitió la nota de crédito de la factura y luego se anuló la guía."),
        new("Accesos", IncidentCategory.Access, "Usuario bloqueado tras cambio de contraseña", "Después de cambiar su contraseña el usuario queda bloqueado al iniciar sesión.", "La cuenta se bloqueó por intentos fallidos con la contraseña antigua guardada en el navegador. Se desbloqueó y se indicó borrar las credenciales guardadas."),
        new("Accesos", IncidentCategory.Access, "Nuevo colaborador sin acceso al módulo de ventas", "Un vendedor recién ingresado no ve el menú de ventas.", "El usuario no tenía asignado el perfil de vendedor. Se asignó el perfil y se le pidió cerrar e iniciar sesión.")
    ];

    private static readonly (string Name, string Area)[] Requesters =
    [
        ("Carla Díaz", "Almacén central"),
        ("Jorge Quispe", "Compras"),
        ("Rosa Medina", "Ventas"),
        ("Miguel Paredes", "Contabilidad"),
        ("Elena Vargas", "Recursos Humanos"),
        ("Luis Huamán", "Despacho"),
        ("Sofía Castro", "Tesorería")
    ];

    public static IEnumerable<Incident> Create(IReadOnlyList<SystemModule> modules, IReadOnlyList<User> agents, DateTimeOffset now)
    {
        var random = new Random(42);
        var moduleIds = modules.ToDictionary(m => m.Name, m => m.Id);

        for (var i = 0; i < 48; i++)
        {
            var template = Templates[i % Templates.Length];
            var requester = Requesters[random.Next(Requesters.Length)];
            var agent = agents[random.Next(agents.Count)];
            var createdAt = now.AddDays(-random.Next(0, 40)).AddHours(-random.Next(1, 9));
            var incident = new Incident(
                template.Title,
                template.Description,
                moduleIds[template.Module],
                template.Category,
                (IncidentPriority)random.Next(4),
                (IncidentChannel)random.Next(4),
                new Requester(requester.Name, requester.Area),
                createdAt);

            var resolvedAt = createdAt.AddHours(random.Next(1, 60));
            if (resolvedAt < now && random.NextDouble() < 0.8)
            {
                incident.Assign(agent.Id, createdAt.AddMinutes(20));
                incident.Resolve(agent.Id, template.Solution, random.Next(10, 120), resolvedAt);
            }
            else if (random.NextDouble() < 0.5)
            {
                incident.Assign(agent.Id, createdAt.AddMinutes(30));
                incident.Comment(agent.Id, "Se pidió al usuario una captura del mensaje de error.", createdAt.AddHours(1));
            }

            yield return incident;
        }
    }
}
