export type UserRole = "Admin" | "Editor" | "Viewer";

export interface User {
    username: string;
    role: UserRole;
}

export interface AuthState {
    token: string | null;
    user: User | null;
    isAuthenticated: boolean;
}