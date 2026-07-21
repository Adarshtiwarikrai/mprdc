import { useEffect, useRef, useState } from 'react';
import { ARS_DATA as D } from '../data.js';
import { ICONS } from '../icons.js';
import MPMap from './MPMap.jsx';

function useClock() {
  const [now, setNow] = useState('');
  useEffect(() => {
    const p = (n) => (n < 10 ? '0' : '') + n;
    function tick() {
      const d = new Date();
      const h = d.getHours() % 12 || 12;
      setNow(`${p(d.getDate())}-${p(d.getMonth() + 1)}-${d.getFullYear()} ${p(h)}:${p(d.getMinutes())}:${p(d.getSeconds())} ${d.getHours() >= 12 ? 'PM' : 'AM'}`);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

const MAP_W_DEFAULT = 340;
const MAP_W_MIN = 240;
const MAP_W_MAX = 720;

function MapCard({ title = 'Live Map', resizable = true }) {
  const [width, setWidth] = useState(() => {
    const w = Number(localStorage.getItem('arsMapWidth'));
    return w >= MAP_W_MIN && w <= MAP_W_MAX ? w : MAP_W_DEFAULT;
  });
  const drag = useRef(null);

  function onHandleDown(e) {
    e.preventDefault();
    drag.current = { startX: e.clientX, startW: width };
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';
    const move = (ev) => {
      const w = Math.min(MAP_W_MAX, Math.max(MAP_W_MIN, drag.current.startW + (drag.current.startX - ev.clientX)));
      setWidth(w);
      localStorage.setItem('arsMapWidth', w);
    };
    const up = () => {
      drag.current = null;
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  }

  function resetWidth() {
    setWidth(MAP_W_DEFAULT);
    localStorage.setItem('arsMapWidth', MAP_W_DEFAULT);
  }

  return (
    <div
      className="card right fill"
      style={{ display: 'flex', position: 'relative', ...(resizable ? { flex: `0 0 ${width}px` } : {}) }}
    >
      {resizable && (
        <div
          className="map-resizer"
          title="Drag to resize the map. Double-click to reset."
          onMouseDown={onHandleDown}
          onDoubleClick={resetWidth}
        >
          <span />
        </div>
      )}
      <div className="card-header">
        <div className="card-title">{title}</div>
        <div className="hd-actions"><span className="badge blue">Madhya Pradesh</span></div>
      </div>
      <div className="map-host"><MPMap /></div>
    </div>
  );
}

/* ================= HOME ================= */
const ROLE_INTRO = {
  admin: 'Manage users, master data and saved places.',
  supervisor: 'Monitor operations, incidents and team performance.',
  dispatcher: 'Report incidents, dispatch vehicles and track response.',
  calltaker: 'Log incoming calls and create incident reports.',
};

export function Home({ user, role, tools, available, onGo }) {
  const name = user.replace(/MPRDC$/i, '');
  const mainTasks = available.filter((k) => k !== 'home' && tools[k].type === 'view');
  const quickTools = available.filter((k) => tools[k].type === 'window');

  return (
    <div className="stack" style={{ overflow: 'auto' }}>
      <div>
        <div className="home-hero">
          <div>
            <h2>Welcome back, {name}</h2>
            <p>{ROLE_INTRO[role]}</p>
          </div>
          {available.includes('log') && (
            <div className="hh-actions">
              <button className="btn btn-primary" onClick={() => onGo('log')}>+ Report Incident</button>
            </div>
          )}
        </div>

        <div className="home-section-title" style={{ marginTop: 0 }}>Workspaces</div>
        <div className="task-grid">
          {mainTasks.map((k) => {
            const t = tools[k];
            return (
              <button className="task-card" key={k} onClick={() => onGo(k)}>
                <span className="tc-ico" dangerouslySetInnerHTML={{ __html: ICONS[t.icon] }} />
                <h3>{t.label}</h3>
                <p>{t.sub}</p>
              </button>
            );
          })}
        </div>

        {quickTools.length > 0 && (
          <>
            <div className="home-section-title">Utilities</div>
            <div className="task-grid">
              {quickTools.map((k) => {
                const t = tools[k];
                return (
                  <button className="task-card" key={k} onClick={() => onGo(k)}>
                    <span className="tc-ico" dangerouslySetInnerHTML={{ __html: ICONS[t.icon] }} />
                    <h3>{t.label}</h3>
                    <p>{t.sub}</p>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ================= ADMIN ================= */
const ADMIN_TILES = [
  { icon: 'contact', title: 'Users', desc: 'System user accounts and role assignment.', count: '24 users' },
  { icon: 'tag', title: 'Contact Categories', desc: 'Categories such as Hospital, Police and Fire.', count: '6 categories' },
  { icon: 'building', title: 'External Agencies', desc: 'Agencies that receive forwarded incidents.', count: '9 agencies' },
  { icon: 'map', title: 'Districts', desc: 'District master list used across the system.', count: '52 districts' },
  { icon: 'tollplaza', title: 'Toll Plazas', desc: 'Toll plaza registry and operators.', count: '89 plazas' },
  { icon: 'incidents', title: 'Incident Types', desc: 'Incident classification: accident, breakdown, fire.', count: '12 types' },
  { icon: 'monveh', title: 'Vehicles', desc: 'Ambulance and patrol vehicle registry.', count: '61 vehicles' },
  { icon: 'email', title: 'SMS / Email Templates', desc: 'Predefined message templates.', count: '18 templates' },
];

export function AdminManage() {
  return (
    <div className="stack" style={{ overflow: 'auto' }}>
      <div className="admin-grid">
        {ADMIN_TILES.map((t) => (
          <div className="admin-tile" key={t.title}>
            <span className="at-ico" dangerouslySetInnerHTML={{ __html: ICONS[t.icon] }} />
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
            <span className="at-count">{t.count} &rarr;</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= REPORT INCIDENT ================= */
export function LogIncident({ notify }) {
  const now = useClock();
  const [assign, setAssign] = useState('dispatcher');

  return (
    <div className="split">
      <div className="card left">
        <div className="card-header">
          <div>
            <div className="card-title">Report Incident</div>
            <div className="card-sub">{now} &middot; <span className="badge">Draft</span></div>
          </div>
          <div className="hd-actions">
            <button className="btn btn-ghost btn-sm">Call back</button>
            <button className="btn btn-ghost btn-sm">Play recording</button>
          </div>
        </div>

        <div className="card-body">
          <div className="form-section">
            <div className="fs-title">Caller Details</div>
            <div className="form-grid cols-3">
              <div className="field">
                <label>Caller name</label>
                <input type="text" placeholder="Full name" />
              </div>
              <div className="field">
                <label>Contact number <span className="req">*</span></label>
                <input type="text" placeholder="10-digit mobile number" />
              </div>
              <div className="field">
                <label>Email (optional)</label>
                <input type="text" placeholder="name@example.com" />
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="fs-title">Incident Details</div>
            <div className="form-grid cols-3">
              <div className="field">
                <label>Incident type <span className="req">*</span></label>
                <select>
                  <option>Select type...</option>
                  <option>Road accident</option>
                  <option>Vehicle breakdown</option>
                  <option>Medical emergency</option>
                  <option>Fire</option>
                  <option>Traffic congestion</option>
                </select>
              </div>
              <div className="field">
                <label>Priority</label>
                <select>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div className="field">
                <label>Injuries reported</label>
                <input type="text" placeholder="Number, if known" />
              </div>
              <div className="field">
                <label>Date of occurrence</label>
                <input type="text" defaultValue="21-07-2026" />
              </div>
              <div className="field">
                <label>Time of occurrence</label>
                <input type="text" defaultValue="01:00 PM" />
              </div>
              <div className="field">
                <label>Attachment (optional)</label>
                <input type="text" placeholder="Choose a file..." />
              </div>
            </div>
            <div className="form-grid cols-1" style={{ marginTop: 12 }}>
              <div className="field">
                <label>Additional information</label>
                <textarea rows="2" placeholder="Details reported by the caller" />
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="fs-title">Location</div>
            <div className="form-grid cols-2">
              <div className="field">
                <label>Location <span className="req">*</span></label>
                <textarea rows="2" placeholder="Road, chainage or nearest toll plaza" />
                <span className="hint">Road name and nearest toll plaza or village.</span>
              </div>
              <div className="field">
                <label>Landmark</label>
                <textarea rows="2" placeholder="Nearby landmark, if any" />
              </div>
            </div>
          </div>

          <div className="form-section" style={{ marginBottom: 0 }}>
            <div className="fs-title">Assignment</div>
            <div className="form-grid cols-3">
              <div className="field">
                <label>Assign to</label>
                <div className="seg">
                  {[['self', 'Self'], ['dispatcher', 'Dispatcher'], ['supervisor', 'Supervisor']].map(([r, l]) => (
                    <button key={r} className={assign === r ? 'active' : ''} onClick={() => setAssign(r)}>{l}</button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label>User</label>
                <select disabled={assign === 'self'}>
                  <option>Select user...</option>
                  <option>Sohail Khan</option><option>Priyanka Shilpi</option><option>Vinita Rawat</option>
                </select>
              </div>
              <div className="field">
                <label>External agency (optional)</label>
                <select>
                  <option>None</option>
                  <option>Police</option><option>Fire Brigade</option><option>Ambulance 108</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="card-footer" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <label className="check">
            <input type="checkbox" /> Incident verified
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost">Reset</button>
            <button className="btn btn-primary" onClick={() => notify?.('Incident submitted and assigned.')}>
              Submit Incident
            </button>
          </div>
        </div>
      </div>
      <MapCard title="Incident Location" />
    </div>
  );
}

/* ================= VIEW INCIDENTS ================= */
export function IncidentDetails({ onReport }) {
  const [flt, setFlt] = useState('assigned');
  return (
    <div className="split">
      <div className="card left">
        <div className="card-header">
          <div>
            <div className="card-title">Incidents</div>
            <div className="card-sub">All reported incidents and their current status</div>
          </div>
          <div className="hd-actions">
            <div className="seg">
              <button className={flt === 'all' ? 'active' : ''} onClick={() => setFlt('all')}>All</button>
              <button className={flt === 'assigned' ? 'active' : ''} onClick={() => setFlt('assigned')}>Assigned to me</button>
              <button className={flt === 'self' ? 'active' : ''} onClick={() => setFlt('self')}>Reported by me</button>
            </div>
          </div>
        </div>
        <div className="card-body" style={{ paddingBottom: 10 }}>
          <div className="filter-bar">
            <div className="field grow">
              <label>Search</label>
              <input type="search" placeholder="Incident ID, location or caller name" />
            </div>
          </div>
        </div>
        <div className="tbl-wrap fill">
          <table className="tbl">
            <thead><tr>
              <th>ID</th><th>Type</th><th>Reported</th><th>Location</th><th>Priority</th><th>Status</th>
            </tr></thead>
            <tbody>
              <tr><td colSpan="6">
                <div className="empty-state">
                  <div className="es-title">No incidents found</div>
                  <p>Reported incidents will appear in this list.</p>
                  {onReport && (
                    <button className="btn btn-primary btn-sm" style={{ marginTop: 14 }} onClick={onReport}>
                      Report Incident
                    </button>
                  )}
                </div>
              </td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <MapCard />
    </div>
  );
}

/* ================= FULL MAP ================= */
export function MapView() {
  return (
    <div className="stack">
      <MapCard title="Madhya Pradesh Road Network" resizable={false} />
    </div>
  );
}

/* ================= TRACK VEHICLES ================= */
export function MonitorVehicle() {
  return (
    <div className="split">
      <div className="card left">
        <div className="card-header">
          <div>
            <div className="card-title">Vehicles</div>
            <div className="card-sub">{D.vehicles.length} vehicles &middot; live availability and location</div>
          </div>
          <div className="hd-actions">
            <button className="btn btn-ghost btn-sm">Call driver</button>
          </div>
        </div>
        <div className="card-body" style={{ paddingBottom: 10 }}>
          <div className="filter-bar">
            <div className="field"><label>District</label><select><option>All</option><option>Dhar</option><option>Bhopal</option><option>Ujjain</option></select></div>
            <div className="field grow">
              <label>Search</label>
              <input type="search" placeholder="Vehicle number or toll plaza" />
            </div>
          </div>
        </div>
        <div className="tbl-wrap fill">
          <table className="tbl">
            <thead><tr>
              <th>Vehicle No.</th><th>Status</th><th>Toll Plaza</th><th>District</th><th>Contact</th>
            </tr></thead>
            <tbody>
              {D.vehicles.map((v, i) => (
                <tr key={i}>
                  <td className="link">{v.reg}</td>
                  <td><span className="badge green">{v.status}</span></td>
                  <td>{v.plaza}</td><td>{v.district}</td><td>{v.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <MapCard />
    </div>
  );
}

/* ================= TEAM ACTIVITY ================= */
const CALL_KPIS = [
  { label: 'Missed Calls', value: 2, tone: 'red' },
  { label: 'Active Calls', value: 0, tone: '' },
  { label: 'Calls in Queue', value: 0, tone: 'violet' },
  { label: 'Calls Today', value: 25, tone: 'green' },
];
const INC_KPIS = [
  { label: 'Open Incidents', value: 0, tone: 'amber' },
  { label: 'In Progress', value: 0, tone: 'violet' },
  { label: 'Resolved', value: 2, tone: 'green' },
  { label: 'Vehicles Dispatched', value: 1, tone: 'red' },
];

export function MonitorActivity() {
  return (
    <div className="stack" style={{ overflow: 'auto' }}>
      <div className="home-section-title" style={{ margin: 0 }}>Call center</div>
      <div className="kpi-grid">
        {CALL_KPIS.map((k) => (
          <div className={'kpi ' + k.tone} key={k.label}>
            <div><div className="k-label">{k.label}</div><div className="k-value">{k.value}</div></div>
          </div>
        ))}
      </div>
      <div className="home-section-title" style={{ margin: 0 }}>Incidents</div>
      <div className="kpi-grid">
        {INC_KPIS.map((k) => (
          <div className={'kpi ' + k.tone} key={k.label}>
            <div><div className="k-label">{k.label}</div><div className="k-value">{k.value}</div></div>
          </div>
        ))}
      </div>
      <div className="card fill" style={{ minHeight: 320 }}>
        <div className="card-header">
          <div>
            <div className="card-title">Agent Availability</div>
            <div className="card-sub">Current status of call takers and dispatchers</div>
          </div>
          <div className="hd-actions">
            <span className="legend-item"><span className="status-dot red" /> On call</span>
            <span className="legend-item"><span className="status-dot green" /> Available</span>
            <span className="legend-item"><span className="status-dot" /> Away</span>
          </div>
        </div>
        <div className="tbl-wrap fill">
          <table className="tbl">
            <thead><tr><th>Name</th><th>Role</th><th>Extension</th><th>Status</th></tr></thead>
            <tbody>
              {D.activityUsers.map((u, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td>{u.role}</td><td>{u.ext}</td>
                  <td>
                    <span className={'badge ' + (u.status === 'Available' ? 'green' : '')}>
                      {u.status === 'Available' ? 'Available' : 'Away'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ================= TOLL PLAZAS ================= */
export function TollPlaza() {
  const connected = D.tollPlazas.filter((t) => t.status !== 'Not Connected').length;
  return (
    <div className="stack">
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <div className="kpi"><div><div className="k-label">Total Plazas</div><div className="k-value">{D.tollPlazas.length}</div></div></div>
        <div className="kpi green"><div><div className="k-label">Connected</div><div className="k-value">{connected}</div></div></div>
        <div className="kpi red"><div><div className="k-label">Disconnected</div><div className="k-value">{D.tollPlazas.length - connected}</div></div></div>
      </div>
      <div className="card fill">
        <div className="card-header">
          <div>
            <div className="card-title">Toll Plaza Connectivity</div>
            <div className="card-sub">Data link status for each toll plaza</div>
          </div>
          <div className="hd-actions"><input type="search" placeholder="Search plaza..." style={{ width: 220 }} /></div>
        </div>
        <div className="tbl-wrap fill">
          <table className="tbl">
            <thead><tr>
              <th>Toll Plaza</th><th>District</th><th>Last Contact</th><th>Status</th>
            </tr></thead>
            <tbody>
              {D.tollPlazas.map((t, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{t.name}</td>
                  <td>{t.district}</td>
                  <td>{t.last || <span style={{ color: 'var(--faint)' }}>Never</span>}</td>
                  <td><span className={'badge ' + (t.status === 'Not Connected' ? 'red' : 'green')}>
                    {t.status === 'Not Connected' ? 'Disconnected' : 'Connected'}
                  </span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ================= SAVED PLACES (POI) ================= */
export function Poi({ onAdd }) {
  return (
    <div className="stack">
      <div className="card fill">
        <div className="card-header">
          <div>
            <div className="card-title">Saved Places</div>
            <div className="card-sub">Points of interest along the road network</div>
          </div>
          <div className="hd-actions">
            <select style={{ width: 170 }}>
              <option>All categories</option>
              {D.poiCategories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input type="search" placeholder="Search place..." style={{ width: 190 }} />
            <button className="btn btn-primary btn-sm" onClick={onAdd}>+ Add Place</button>
          </div>
        </div>
        <div className="tbl-wrap fill">
          <table className="tbl">
            <thead><tr>
              <th>ID</th><th>Name</th><th>Coordinates</th><th>Verified</th><th style={{ textAlign: 'right' }}>Actions</th>
            </tr></thead>
            <tbody>
              {D.pois.map((p) => (
                <tr key={p.id}>
                  <td style={{ color: 'var(--muted)' }}>#{p.id}</td>
                  <td style={{ fontWeight: 600 }}>{p.name}</td>
                  <td style={{ color: 'var(--muted)' }}>{p.lat}, {p.lng}</td>
                  <td>{p.verified ? <span className="badge green">Verified</span> : <span className="badge">Pending</span>}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn btn-ghost btn-sm">Edit</button>
                    <button className="btn btn-ghost btn-sm">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card-footer" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>Showing 10 of 1,677 places</span>
          <div className="pager">
            <button>&#8249; Previous</button>
            <button className="cur">1</button><button>2</button><button>3</button>
            <span style={{ color: 'var(--faint)' }}>…</span><button>168</button>
            <button>Next &#8250;</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= ADD / UPDATE PLACE ================= */
export function PoiMap({ onBack, notify }) {
  return (
    <div className="split">
      <div className="card left">
        <div className="card-header">
          <div>
            <div className="card-title">Add / Update Place</div>
            <div className="card-sub">Location preview is shown on the map</div>
          </div>
          <div className="hd-actions">
            <button className="btn btn-ghost btn-sm" onClick={onBack}>Back to list</button>
          </div>
        </div>
        <div className="card-body">
          <div className="form-grid cols-3">
            <div className="field">
              <label>Place name <span className="req">*</span></label>
              <input type="text" defaultValue="Meethalal & Sons Petrol Pump" />
            </div>
            <div className="field">
              <label>Category</label>
              <select disabled><option>Petrol Pump</option></select>
            </div>
            <div className="field">
              <label>District <span className="req">*</span></label>
              <select><option>Select district...</option><option>Alirajpur</option><option>Dhar</option></select>
            </div>
            <div className="field"><label>Latitude</label><input type="text" defaultValue="22.308695" /></div>
            <div className="field"><label>Longitude</label><input type="text" defaultValue="74.353081" /></div>
            <div className="field"><label>Phone (optional)</label><input type="text" placeholder="Contact number" /></div>
          </div>
          <div className="form-grid cols-1" style={{ marginTop: 12 }}>
            <div className="field">
              <label>Address</label>
              <textarea rows="2" defaultValue="SH 26, Alirajpur, Madhya Pradesh, India" />
            </div>
          </div>
          <label className="check" style={{ marginTop: 12 }}>
            <input type="checkbox" defaultChecked /> Verified location
          </label>
        </div>
        <div className="card-footer">
          <button className="btn btn-ghost" onClick={onBack}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { notify?.('Place saved.'); onBack?.(); }}>Save Place</button>
        </div>
      </div>
      <MapCard title="Location Preview" />
    </div>
  );
}
