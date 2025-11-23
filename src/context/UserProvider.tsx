import React, { createContext, useContext, useMemo, useEffect } from 'react';
import { useFetchUsers } from '../hooks/useFetchUsers';
import { User } from '../types';

type UserContextType = {
  users: User[];
  addUser: (u: User) => void;
  updateUser: (u: User) => void;
  deleteUser: (id: string) => void;
  loading: boolean;
  error: string | null;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { users, setUsers, loading, error } = useFetchUsers();

  // hydrate from localStorage if available (merge once)
  useEffect(() => {
    try {
      const raw = localStorage.getItem('users_v1');
      if (raw) {
        const parsed: User[] = JSON.parse(raw);
        // prefer local storage only if it has items
        if (parsed && parsed.length) setUsers((prev) => parsed.concat(prev.filter(p => !parsed.find(x => x.id === p.id))));
      }
    } catch (e) {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // persist to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem('users_v1', JSON.stringify(users));
    } catch (e) {
      // ignore
    }
  }, [users]);

  const addUser = (u: User) => setUsers((prev) => [u, ...prev]);
  const updateUser = (u: User) => setUsers((prev) => prev.map((p) => (p.id === u.id ? u : p)));
  const deleteUser = (id: string) => setUsers((prev) => prev.filter((p) => p.id !== id));

  const value = useMemo(
    () => ({ users, addUser, updateUser, deleteUser, loading, error }),
    [users, loading, error]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export function useUsers() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUsers must be used within UserProvider');
  return ctx;
}
