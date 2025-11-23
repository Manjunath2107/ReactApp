import React from 'react';
import { User } from '../types';

type Props = {
  users: User[];
  onEdit: (u: User) => void;
  onDelete: (id: string) => void;
};

export const UserTable: React.FC<Props> = ({ users, onEdit, onDelete }) => {
  if (!users.length) return <div>No users found.</div>;

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td>{u.company?.name}</td>
              <td>
                <button onClick={() => onEdit(u)}>Edit</button>
                <button onClick={() => onDelete(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
