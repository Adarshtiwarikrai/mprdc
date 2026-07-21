import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../icons.js';
import FloatingWindow from '../components/FloatingWindow.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { Telephony, Sms, Email, ScratchPad, SearchContact, VideoStream } from '../components/windows.jsx';
import {
  Home, AdminManage, LogIncident, IncidentDetails, MapView,
  MonitorVehicle, MonitorActivity, TollPlaza, Poi, PoiMap,
} from '../components/views.jsx';

/* Tool definitions. `sub` is shown on Home cards and topbar subtitles. */
const TOOLS = {
  home: { label: 'Home', sub: 'Overview of your tools and tasks', type: 'view', view: 'home', icon: 'home' },
  log: { label: 'Report Incident', sub: 'Log a new incident report', type: 'view', view: 'log', icon: 'log' },
  incidents: { label: 'Incidents', sub: 'All reported incidents and their status', type: 'view', view: 'incidents', icon: 'incidents' },
  dial112: { label: 'Call 112', sub: 'Emergency dialer', type: 'window', win: 'telephony', icon: 'dial112' },
  telephony: { label: 'Phone', sub: 'Dialer and call history', type: 'window', win: 'telephony', icon: 'telephony' },
  video: { label: 'Cameras', sub: 'Live toll plaza camera feeds', type: 'window', win: 'video', icon: 'video' },
  sms: { label: 'SMS', sub: 'Read and send text messages', type: 'window', win: 'sms', icon: 'sms' },
  email: { label: 'Email', sub: 'Read and send email', type: 'window', win: 'email', icon: 'email' },
  scratch: { label: 'Notes', sub: 'Quick notes during calls', type: 'window', win: 'scratch', icon: 'scratch' },
  contact: { label: 'Contacts', sub: 'Directory of hospitals, police and staff', type: 'window', win: 'contact', icon: 'contact' },
  monveh: { label: 'Vehicles', sub: 'Live location and status of response vehicles', type: 'view', view: 'vehicle', icon: 'monveh' },
  monact: { label: 'Team Activity', sub: 'Agent availability and workload', type: 'view', view: 'activity', icon: 'monact' },
  tollplaza: { label: 'Toll Plazas', sub: 'Data connectivity status of toll plazas', type: 'view', view: 'tollplaza', icon: 'tollplaza' },
  map: { label: 'Live Map', sub: 'Road network overview', type: 'view', view: 'map', icon: 'map' },
  addpoi: { label: 'Saved Places', sub: 'Points of interest along the network', type: 'view', view: 'poi', icon: 'addpoi' },
  admin: { label: 'Manage Data', sub: 'Users, categories and master data', type: 'view', view: 'admin', icon: 'contact' },
};

const NAV_GROUPS = [
  { label: '', items: ['home'] },
  { label: 'Operations', items: ['log', 'incidents', 'map'] },
  { label: 'Monitoring', items: ['monveh', 'monact', 'tollplaza'] },
  { label: 'Communication', items: ['dial112', 'telephony', 'contact', 'sms', 'email', 'video', 'scratch'] },
  { label: 'Administration', items: ['addpoi', 'admin'] },
];

const ROLES = {
  admin: { tools: ['home', 'admin', 'telephony', 'video', 'sms', 'email', 'scratch', 'map', 'addpoi'] },
  supervisor: { tools: ['home', 'log', 'incidents', 'dial112', 'telephony', 'video', 'sms', 'email', 'scratch', 'contact', 'monveh', 'monact', 'tollplaza', 'map', 'addpoi'] },
  dispatcher: { tools: ['home', 'log', 'incidents', 'dial112', 'telephony', 'video', 'sms', 'email', 'scratch', 'contact', 'monveh', 'monact', 'tollplaza', 'map', 'addpoi'] },
  calltaker: { tools: ['home', 'log', 'incidents', 'telephony', 'sms', 'email', 'scratch', 'contact', 'map'] },
};

const WIN_META = {
  telephony: { title: 'Phone' },
  sms: { title: 'SMS', link: 'Link to Incident' },
  email: { title: 'Email', link: 'Link to Incident' },
  scratch: { title: 'Notes' },
  contact: { title: 'Contacts' },
  video: { title: 'Cameras' },
};

const VIEW_TO_TOOL = {
  home: 'home', log: 'log', incidents: 'incidents', map: 'map', vehicle: 'monveh',
  activity: 'monact', tollplaza: 'tollplaza', poi: 'addpoi', poimap: 'addpoi', admin: 'admin',
};

export default function Console() {
  const navigate = useNavigate();
  const [role, setRole] = useState(() => {
    const r = localStorage.getItem('arsRole');
    return ROLES[r] ? r : 'dispatcher';
  });
  const [user] = useState(() => localStorage.getItem('arsUser') || 'AjayMPRDC');
  const [view, setView] = useState('home');
  const [windows, setWindows] = useState([]);
  const [zTop, setZTop] = useState(50);
  const [dialog, setDialog] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  const cfg = ROLES[role];

  useEffect(() => {
    if (!localStorage.getItem('arsRole')) navigate('/');
  }, [navigate]);

  const confirm = (text, onYes) => setDialog({ text, onYes });

  function notify(msg) {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }

  function openWindow(kind) {
    setWindows((prev) => {
      const nextZ = zTop + 1;
      setZTop(nextZ);
      const existing = prev.find((w) => w.kind === kind);
      if (existing) return prev.map((w) => (w.kind === kind ? { ...w, z: nextZ } : w));
      const offset = (prev.length * 28) % 140;
      return [...prev, { id: kind + '-' + Date.now(), kind, x: 90 + offset, y: 20 + offset, z: nextZ }];
    });
  }

  function focusWindow(id) {
    const nextZ = zTop + 1;
    setZTop(nextZ);
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, z: nextZ } : w)));
  }

  const closeWindow = (id) => setWindows((prev) => prev.filter((w) => w.id !== id));

  function go(key) {
    const t = TOOLS[key];
    if (!t) return;
    if (t.type === 'view') setView(t.view);
    else openWindow(t.win);
  }

  function switchRole(r) {
    setRole(r);
    localStorage.setItem('arsRole', r);
    setView('home');
    setWindows([]);
  }

  function logout() {
    confirm('Are you sure you want to log out?', () => {
      localStorage.removeItem('arsRole');
      navigate('/');
    });
  }

  const titleTool = TOOLS[VIEW_TO_TOOL[view]] || TOOLS.home;

  function renderView() {
    switch (view) {
      case 'home': return <Home user={user} role={role} tools={TOOLS} available={cfg.tools} onGo={go} />;
      case 'admin': return <AdminManage />;
      case 'log': return <LogIncident notify={notify} />;
      case 'incidents': return <IncidentDetails onReport={cfg.tools.includes('log') ? () => go('log') : null} />;
      case 'map': return <MapView />;
      case 'vehicle': return <MonitorVehicle />;
      case 'activity': return <MonitorActivity />;
      case 'tollplaza': return <TollPlaza />;
      case 'poi': return <Poi onAdd={() => setView('poimap')} />;
      case 'poimap': return <PoiMap onBack={() => setView('poi')} notify={notify} />;
      default: return null;
    }
  }

  function renderWindowBody(kind) {
    switch (kind) {
      case 'telephony': return <Telephony />;
      case 'sms': return <Sms confirm={confirm} />;
      case 'email': return <Email confirm={confirm} />;
      case 'scratch': return <ScratchPad />;
      case 'contact': return <SearchContact />;
      case 'video': return <VideoStream />;
      default: return null;
    }
  }

  const initials = user.replace(/MPRDC$/i, '').slice(0, 2).toUpperCase() || 'US';

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="sb-brand">
          <div className="mprdc-logo"><span className="logo-road" /><span className="logo-text">MPRDC</span></div>
          <div>
            <div className="bt1">ARS &amp; TMC</div>
            <div className="bt2">MPRDC &middot; v2.0.1.15</div>
          </div>
        </div>
        <nav className="sb-nav">
          {NAV_GROUPS.map((g, gi) => {
            const items = g.items.filter((k) => cfg.tools.includes(k));
            if (!items.length) return null;
            return (
              <div key={gi}>
                {g.label && <div className="sb-group-label">{g.label}</div>}
                {items.map((k) => {
                  const t = TOOLS[k];
                  const active = t.type === 'view' && VIEW_TO_TOOL[view] === k;
                  return (
                    <button
                      key={k}
                      className={'sb-item' + (active ? ' active' : '')}
                      onClick={() => go(k)}
                      title={t.sub}
                    >
                      <span dangerouslySetInnerHTML={{ __html: ICONS[t.icon] }} />
                      {t.label}
                      {t.type === 'window' && <span className="win-hint" title="Opens in a small window">&#8599;</span>}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>
        <div className="sb-foot">Emergency helpline: 1099</div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="tb-title">
            <h1>{titleTool.label}</h1>
            <p>{titleTool.sub}</p>
          </div>
          <div className="tb-actions">
            <span className="helpline"><span className="pulse" /> Emergency <b>1099</b></span>
            <div className="role-select">
              <span>Role</span>
              <select value={role} onChange={(e) => switchRole(e.target.value)}>
                <option value="admin">Admin</option>
                <option value="supervisor">Supervisor</option>
                <option value="dispatcher">Dispatcher</option>
                <option value="calltaker">Calltaker</option>
              </select>
            </div>
            <div className="user-chip">
              <div className="avatar">{initials}</div>
              <div>
                <div className="u-name">{user}</div>
                <div className="u-role">{role}</div>
              </div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={logout}>Logout</button>
          </div>
        </header>

        <div className="content">
          {renderView()}

          {windows.map((w) => (
            <FloatingWindow
              key={w.id}
              title={WIN_META[w.kind].title}
              link={WIN_META[w.kind].link}
              initial={{ x: w.x, y: w.y }}
              z={w.z}
              onFocus={() => focusWindow(w.id)}
              onClose={() => closeWindow(w.id)}
            >
              {renderWindowBody(w.kind)}
            </FloatingWindow>
          ))}
        </div>
      </div>

      {dialog && (
        <ConfirmDialog
          text={dialog.text}
          onYes={() => { const cb = dialog.onYes; setDialog(null); cb?.(); }}
          onNo={() => setDialog(null)}
        />
      )}

      <div className="toast-wrap">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            <span className="t-ico">&#10003;</span>
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}
