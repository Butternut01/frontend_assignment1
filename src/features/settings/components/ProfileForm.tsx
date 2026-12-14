import { useState, type FormEvent } from 'react';
import type { User } from '@/core/types';

export function ProfileForm({ user, onSave }: { user: User; onSave: (v: Pick<User, 'name' | 'role'>) => void }) {
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState(user.role);
  const [saved, setSaved] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSave({ name: name.trim() || user.name, role: role.trim() });
    setSaved(true);
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Email
        <input value={user.email} disabled />
      </label>
      <label>
        Name
        <input value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} />
      </label>
      <label>
        Role
        <input value={role} onChange={(e) => { setRole(e.target.value); setSaved(false); }} />
      </label>
      <button className="btn btn--primary">Save profile</button>
      {saved && <p className="hint" role="status">Profile saved</p>}
    </form>
  );
}
