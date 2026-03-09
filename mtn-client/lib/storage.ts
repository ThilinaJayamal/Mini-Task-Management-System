const TOKEN_KEY = "task_app_token";
const ROLE_KEY = "task_app_role";
const USERNAME_KEY = "task_app_username";

// Check if we're running in browser environment
const isBrowser = typeof window !== "undefined";

function getItem(key: string): string | null {
  if (!isBrowser) return null;
  return localStorage.getItem(key);
}

function setItem(key: string, value: string): void {
  if (!isBrowser) return;
  localStorage.setItem(key, value);
}

function removeItem(key: string): void {
  if (!isBrowser) return;
  localStorage.removeItem(key);
}

// Token management
export const getAccessToken = () => getItem(TOKEN_KEY);
export const setAccessToken = (token: string) => setItem(TOKEN_KEY, token);
export const clearAccessToken = () => removeItem(TOKEN_KEY);

// Role management
export const getUserRole = () => getItem(ROLE_KEY);
export const setUserRole = (role: string) => setItem(ROLE_KEY, role);

// Username management
export const getUsername = () => getItem(USERNAME_KEY);
export const setUsername = (username: string) => setItem(USERNAME_KEY, username);

// Clear all user identity data
export function clearUserIdentity(): void {
  removeItem(ROLE_KEY);
  removeItem(USERNAME_KEY);
}
