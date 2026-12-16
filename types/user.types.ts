export type UserRole = "admin" | "manager" | "customer";

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;
}
