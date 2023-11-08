import { Role, User } from "@/interfaces/User";

export enum Permission {
  // Common permissions
  readCompany = "readCompany",

  // Admin permissions
  updateCompany = "updateCompany",
  inviteUser = "inviteUser",
  deleteUser = "deleteUser",
}

export const rolePermissions: Record<Role, Permission[]> = {
  [Role.admin]: [
    Permission.readCompany,
    Permission.updateCompany,
    Permission.inviteUser,
    Permission.deleteUser,
  ],
  [Role.user]: [Permission.readCompany],
};

export const getPermission = (user: User, permissions: Permission[]) => {
  const role = user.role as Role;

  return permissions.every((p) => rolePermissions[role].includes(p));
};
