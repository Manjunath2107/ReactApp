import { User } from './types';

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!res.ok) throw new Error('Failed to fetch users');
  const data = await res.json();
  return data.map((u: any) => ({
    id: String(u.id),
    name: u.name,
    email: u.email,
    phone: u.phone,
    company: { name: u.company?.name }
  }));
}
