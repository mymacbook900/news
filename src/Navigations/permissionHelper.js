import { rolePermissions } from "./rolePermissions ";

export const can = (role, feature, value) => {
  return rolePermissions[role]?.[feature]?.includes(value);
};
