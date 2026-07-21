import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBodyClass } from '../components/useBodyClass.js';
import { ICONS } from '../icons.js';

const DEFAULT_USERS = {
  admin: 'AliMPRDC',
  supervisor: 'AjayMPRDC',
  dispatcher: 'SohailMPRDC',
  calltaker: 'PriyankaMPRDC',
  dashboard: 'ViewerMPRDC',
};

const ROLE_OPTIONS = [
  { id: 'dispatcher', label: 'Dispatcher', desc: 'Vehicle dispatch & response', icon: ICONS.monveh },
  { id: 'supervisor', label: 'Supervisor', desc: 'Operations oversight', icon: ICONS.monact },
  { id: 'calltaker', label: 'Calltaker', desc: 'Emergency call handling', icon: ICONS.telephony },
  { id: 'admin', label: 'Admin', desc: 'System administration', icon: ICONS.contact },
  { id: 'dashboard', label: 'Dashboard Viewer', desc: 'Reports & analytics', icon: ICONS.map },
];

export default function Login() {
  useBodyClass('login-body');
  const navigate = useNavigate();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [role, setRole] = useState('dispatcher');

  useEffect(() => {
    localStorage.removeItem('arsRole');
  }, []);

  function submit(e) {
    e.preventDefault();
    const name = user.trim() || DEFAULT_USERS[role];
    localStorage.setItem('arsRole', role);
    localStorage.setItem('arsUser', name);
    navigate(role === 'dashboard' ? '/dashboard' : '/app');
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-brand">
          <div className="mprdc-logo big"><span className="logo-road" /><span className="logo-text">MPRDC</span></div>
          <div>
            <h1>ARS &amp; TMC</h1>
            <p>Madhya Pradesh Road Development Corporation Ltd.</p>
            <div className="login-ver">Accident Response System &middot; v2.0.1.15</div>
          </div>
        </div>

        <form className="login-form" onSubmit={submit} autoComplete="off">
          <div className="field">
            <label htmlFor="lgUser">User name</label>
            <input id="lgUser" type="text" placeholder="Enter your user name"
              value={user} onChange={(e) => setUser(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="lgPass">Password</label>
            <input id="lgPass" type="password" placeholder="Enter your password"
              value={pass} onChange={(e) => setPass(e.target.value)} />
          </div>

          <div className="field" style={{ marginBottom: 8 }}>
            <label>Sign in as</label>
          </div>
          <div className="role-grid">
            {ROLE_OPTIONS.map((r) => (
              <button
                type="button"
                key={r.id}
                className={'role-card' + (role === r.id ? ' sel' : '')}
                onClick={() => setRole(r.id)}
              >
                <span dangerouslySetInnerHTML={{ __html: r.icon }} />
                <span className="rc-main">
                  {r.label}
                  <span className="rc-desc">{r.desc}</span>
                </span>
              </button>
            ))}
          </div>

          <button type="submit" className="btn btn-primary login-submit">Sign in</button>
          <div className="login-note">Call 1099 for Highway Emergency</div>
        </form>
      </div>
    </div>
  );
}
