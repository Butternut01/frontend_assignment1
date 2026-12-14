import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { selectUser, updateProfile } from '@/features/auth';
import { Card } from '@/shared/components';
import { ProfileForm } from '../components/ProfileForm';
import { setNotificationsEnabled, setSimulateErrors, setTheme } from '../settingsSlice';

export function SettingsPage() {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((s) => s.settings);
  const user = useAppSelector(selectUser);

  return (
    <>
      <h1>Settings</h1>
      <div className="grid-2">
        <Card title="Profile">{user && <ProfileForm user={user} onSave={(v) => dispatch(updateProfile(v))} />}</Card>
        <Card title="Preferences">
          <div className="form">
            <label className="check">
              <input type="checkbox" checked={settings.theme === 'dark'} onChange={(e) => dispatch(setTheme(e.target.checked ? 'dark' : 'light'))} />
              Dark theme
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={(e) => dispatch(setNotificationsEnabled(e.target.checked))}
              />
              Enable notifications
            </label>
            <label className="check">
              <input type="checkbox" checked={settings.simulateErrors} onChange={(e) => dispatch(setSimulateErrors(e.target.checked))} />
              Simulate API failures (demo error handling)
            </label>
          </div>
        </Card>
      </div>
    </>
  );
}
