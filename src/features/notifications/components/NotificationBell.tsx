import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { clearAll, markAllRead } from '../notificationsSlice';

export function NotificationBell() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((s) => s.notifications.items);
  const [open, setOpen] = useState(false);
  const unread = items.filter((n) => !n.read).length;

  const toggle = () => {
    if (open) dispatch(markAllRead());
    setOpen(!open);
  };

  return (
    <div className="bell">
      <button className="btn" onClick={toggle} aria-label={`Notifications, ${unread} unread`} aria-expanded={open}>
        🔔 {unread > 0 && <span className="badge">{unread}</span>}
      </button>
      {open && (
        <div className="bell__panel" role="dialog" aria-label="Notifications">
          <div className="bell__head">
            <strong>Notifications</strong>
            <button className="btn btn--small" onClick={() => dispatch(clearAll())}>
              Clear
            </button>
          </div>
          {items.length === 0 && <p className="empty">You're all caught up</p>}
          <ul>
            {items.map((n) => (
              <li key={n.id} className={`note note--${n.level}`}>
                {n.message}
                <time>{new Date(n.createdAt).toLocaleTimeString()}</time>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
