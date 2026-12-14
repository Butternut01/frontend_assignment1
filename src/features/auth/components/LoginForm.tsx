import { useState, type FormEvent } from 'react';
import { ErrorMessage } from '@/shared/components';

interface Props {
  loading: boolean;
  error: string | null;
  onSubmit: (email: string, password: string) => void;
}

/** Presenter: pure UI, no store or router knowledge. */
export function LoginForm({ loading, error, onSubmit }: Props) {
  const [email, setEmail] = useState('demo@taskflow.dev');
  const [password, setPassword] = useState('');

  const handle = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(email, password);
  };

  return (
    <form className="form" onSubmit={handle}>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>
      {error && <ErrorMessage message={error} />}
      <button className="btn btn--primary" disabled={loading}>
        {loading ? 'Signing in…' : 'Sign in'}
      </button>
      <p className="hint">Demo: demo@taskflow.dev / password123</p>
    </form>
  );
}
