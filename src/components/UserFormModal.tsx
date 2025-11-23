import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { User } from '../types';


type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (u: User) => void;
  initial?: User | null;
};

export const UserFormModal: React.FC<Props> = ({ open, onClose, onSave, initial }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<User>({
    defaultValues: initial ?? undefined
  });

  useEffect(() => {
    reset(initial ?? { id: '', name: '', email: '', phone: '', company: { name: '' } });
  }, [initial, reset, open]);

  if (!open) return null;

  const submit = (data: any) => {
    const toSave: User = {
      id: data.id || String(Date.now()),
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: { name: data.company?.name || '' }
    };
    onSave(toSave);
    onClose();
  };

  return (
    <div className="modalBackdrop">
      <div className="modal">
        <h3>{initial ? 'Edit User' : 'Create User'}</h3>
        <form onSubmit={handleSubmit(submit)}>
          <div>
            <label>Name</label>
            <input {...register('name', { required: 'Name is required' })} />
            {errors.name && <div className="error">{errors.name.message}</div>}
          </div>

          <div>
            <label>Email</label>
            <input
              {...register('email', {
                required: 'Email required',
                pattern: { value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, message: 'Invalid email' }
              })}
            />
            {errors.email && <div className="error">{errors.email.message}</div>}
          </div>

          <div>
            <label>Phone</label>
            <input {...register('phone')} />
          </div>

          <div>
            <label>Company</label>
            <input {...register('company.name')} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};
