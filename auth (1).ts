// Mock authentication system using localStorage
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'student' | 'admin';
}

const USERS_KEY = 'elearning_users';
const CURRENT_USER_KEY = 'elearning_current_user';

// Initialize with admin account
const initializeUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  if (!users) {
    const defaultUsers = [
      {
        id: 'admin-1',
        username: 'admin',
        email: 'admin@elearn.com',
        password: 'admin123', // In production, this would be hashed
        role: 'admin'
      }
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  }
};

export const register = (username: string, email: string, password: string): { success: boolean; message: string; user?: User } => {
  initializeUsers();
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  
  // Check if user already exists
  if (users.find((u: any) => u.email === email)) {
    return { success: false, message: 'Email already registered' };
  }
  
  if (users.find((u: any) => u.username === username)) {
    return { success: false, message: 'Username already taken' };
  }
  
  const newUser = {
    id: `user-${Date.now()}`,
    username,
    email,
    password, // In production, hash this
    role: 'student' as const
  };
  
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  const { password: _, ...userWithoutPassword } = newUser;
  return { success: true, message: 'Registration successful', user: userWithoutPassword };
};

export const login = (email: string, password: string): { success: boolean; message: string; user?: User } => {
  initializeUsers();
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  
  const user = users.find((u: any) => u.email === email && u.password === password);
  
  if (!user) {
    return { success: false, message: 'Invalid email or password' };
  }
  
  const { password: _, ...userWithoutPassword } = user;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
  
  return { success: true, message: 'Login successful', user: userWithoutPassword };
};

export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem(CURRENT_USER_KEY);
  return userStr ? JSON.parse(userStr) : null;
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

export const isAdmin = (): boolean => {
  const user = getCurrentUser();
  return user?.role === 'admin';
};
