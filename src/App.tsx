import React, { useMemo, useState } from 'react';
import { useUsers } from './context/UserProvider';
import { SearchBar } from './components/SearchBar';
import { UserTable } from './components/UserTable';
import { UserFormModal } from './components/UserFormModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { Pagination } from './components/Pagination';
import { User } from './types';

function App() {
  const { users, addUser, updateUser, deleteUser, loading, error } = useUsers();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toDelete, setToDelete] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  }, [users, search]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (page > totalPages) setPage(1);

  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const handleSave = (u: User) => {
    const exists = users.some((x) => x.id === u.id);
    if (exists) updateUser(u);
    else addUser(u);
  };

  const handleEdit = (u: User) => {
    setEditing(u);
    setFormOpen(true);
  };

  const handleDelete = (id: string) => {
    setToDelete(id);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (toDelete) deleteUser(toDelete);
    setToDelete(null);
    setConfirmOpen(false);
  };

  return (
    <div className="container">
      <h1>User Management</h1>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ flex: 1 }}>
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <div>
          <button onClick={openCreate}>Create User</button>
        </div>
      </div>

      {loading && <div>Loading users...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}

      {!loading && !error && (
        <>
          <UserTable users={paged} onEdit={handleEdit} onDelete={handleDelete} />
          <Pagination page={page} pageSize={pageSize} total={total} setPage={setPage} />
        </>
      )}

      <UserFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        initial={editing}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Delete user"
        message="This action cannot be undone. Are you sure you want to delete this user?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

export default App;
