namespace Domain.Users;

public static class RolePermissions
{
    public static bool CanReopenIncidents(this Role role) => role is Role.Admin or Role.Approver;
}
