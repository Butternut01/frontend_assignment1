import { NavLink, Outlet } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from './hooks';
import { logout, selectUser } from '@/features/auth';
import { NotificationBell } from '@/features/notifications';

export function AppLayout() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">TaskFlow</div>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <NotificationBell />
          <span className="user">{user?.name}</span>
          <button className="btn btn--small" onClick={() => dispatch(logout())}>Log out</button>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
