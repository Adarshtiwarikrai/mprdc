import { useState } from 'react';
import { ARS_DATA as D } from '../data.js';

/* --- shared tab strip --- */
function Tabs({ tabs, active, onChange }) {
  return (
    <div className="wtabs">
      {tabs.map((t) => (
        <div
          key={t.id}
          className={'wtab' + (active === t.id ? ' active' : '')}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </div>
      ))}
    </div>
  );
}

/* --- inbox panel used by SMS + Email --- */
function InboxPanel({ items, icon, confirmLabel, confirm }) {
  const [list, setList] = useState(items);
  const [sel, setSel] = useState(0);

  function del() {
    confirm(confirmLabel, () => {
      setList((prev) => prev.filter((_, i) => i !== sel));
      setSel(0);
    });
  }

  return (
    <div className="msg-layout">
      <div className="msg-list">
        {list.map((m, i) => (
          <div
            key={i}
            className={'msg-item' + (i === sel ? ' sel' : '')}
            onClick={() => setSel(i)}
          >
            <span className="mi-ico" dangerouslySetInnerHTML={{ __html: icon }} />
            <span className="mi-main">
              <span className="mi-from">{m.from}</span>
              <span className="mi-text">{m.text}</span>
            </span>
            <span className="mi-date">{m.date}</span>
          </div>
        ))}
      </div>
      <div className="msg-reading">
        <div className="msg-actions">
          <button>&#9993; New Message</button>
          <button>&#8617; Reply</button>
          <button>&#8618; Forward</button>
          <button onClick={del}>&#128465; Delete</button>
        </div>
        <div className="msg-content"><div className="mc-box" /></div>
      </div>
    </div>
  );
}

function ContactTable({ rows }) {
  return (
    <div className="contact-grid">
      <table>
        <thead>
          <tr><th /><th>Name</th><th>PhoneNo</th><th>Organization</th><th>Category</th></tr>
        </thead>
        <tbody>
          {rows.map((c, i) => (
            <tr key={i}>
              <td><input type="checkbox" /></td>
              <td>{c.name}</td><td>{c.phone}</td><td>{c.org || ''}</td><td>{c.cat}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ================= TELEPHONY ================= */
export function Telephony() {
  const [tab, setTab] = useState('make');
  const [num, setNum] = useState('');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0'];

  return (
    <>
      <Tabs
        tabs={[{ id: 'make', label: 'MakeCall' }, { id: 'hist', label: 'CallHistory' }]}
        active={tab} onChange={setTab}
      />
      {tab === 'make' ? (
        <div className="tele-body">
          <div className="tele-panel">
            <div className="dial-display">
              <div className="dd-msg">Registration Failed</div>
              <div>{num}</div>
            </div>
            <div className="dial-grid">
              {keys.map((k) => (
                <button key={k} onClick={() => setNum((n) => (n.length < 14 ? n + k : n))}>{k}</button>
              ))}
              <button onClick={() => setNum('')}>Clear</button>
            </div>
            <div className="dial-call"><button>&#128222;</button></div>
          </div>
          <div className="tele-glyph">
            <svg viewBox="0 0 24 24">
              <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.25 1z" fill="#4a7aa0" />
            </svg>
          </div>
        </div>
      ) : (
        <div className="callhist-table" style={{ background: '#fff' }}>
          <table className="tbl">
            <thead><tr><th>Number</th><th>Type</th><th>Date/Time</th><th>Duration</th></tr></thead>
            <tbody>
              <tr><td>7991880973</td><td>Incoming</td><td>21-07-2026 12:41 PM</td><td>00:02:11</td></tr>
              <tr><td>9993008583</td><td>Missed</td><td>21-07-2026 11:05 AM</td><td>-</td></tr>
              <tr><td>1099</td><td>Outgoing</td><td>20-07-2026 06:22 PM</td><td>00:04:47</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

/* ================= SMS ================= */
export function Sms({ confirm }) {
  const [tab, setTab] = useState('inbox');
  return (
    <>
      <Tabs
        tabs={[{ id: 'inbox', label: 'Inbox' }, { id: 'send', label: 'Send SMS' }]}
        active={tab} onChange={setTab}
      />
      {tab === 'inbox' ? (
        <div style={{ width: 660 }}>
          <InboxPanel items={D.smsInbox} icon="&#128100;" confirmLabel="Do you want to delete selected SMS ?" confirm={confirm} />
        </div>
      ) : (
        <div style={{ width: 660 }}>
          <div className="send-form">
            <div className="sf-col">
              <div className="fg-row"><label>Mobile Number :</label><input type="text" /></div>
              <div className="fg-row"><label>Group :</label><select disabled style={{ background: '#e8e8e8' }}><option /></select></div>
              <div className="fg-row"><label>Template :</label><select><option /><option>Accident Alert</option><option>Vehicle Dispatched</option></select></div>
              <div className="fg-row"><label>Template Name :</label><input type="text" /></div>
              <div className="fg-row"><label>Message :</label><textarea /></div>
            </div>
            <div className="sf-col">
              <div className="fg-row"><label>Search Contact By Name/Number :</label><input type="text" /></div>
              <div className="fg-row"><label>Select Contacts By :</label><select><option>Category</option><option>Group</option></select></div>
              <div className="fg-row"><label>Category :</label><select><option>All</option><option>Hospital</option><option>Police</option><option>Firebrigade</option></select></div>
              <div className="fg-row"><label>Group :</label><select disabled style={{ background: '#e8e8e8' }}><option /></select></div>
              <div className="fg-row"><label>Group Name :</label><input type="text" /></div>
              <ContactTable rows={D.contacts} />
            </div>
            <div className="sf-actions">
              <div className="grp">
                <button className="btn btn-ghost btn-sm">Update Template</button>
                <button className="btn btn-ghost btn-sm">Save As Template</button>
                <button className="btn btn-primary btn-sm">Send</button>
                <button className="btn btn-ghost btn-sm">Reset</button>
              </div>
              <div className="grp">
                <button className="btn btn-ghost btn-sm">Update Group</button>
                <button className="btn btn-ghost btn-sm">Create Group</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ================= EMAIL ================= */
export function Email({ confirm }) {
  const [tab, setTab] = useState('inbox');
  return (
    <>
      <Tabs
        tabs={[{ id: 'inbox', label: 'Inbox' }, { id: 'send', label: 'Send Email' }]}
        active={tab} onChange={setTab}
      />
      {tab === 'inbox' ? (
        <div style={{ width: 660 }}>
          <InboxPanel items={D.emailInbox} icon="&#128231;" confirmLabel="Do you want to delete selected Email ?" confirm={confirm} />
        </div>
      ) : (
        <div style={{ width: 680 }}>
          <div className="send-form">
            <div className="sf-col">
              <div className="fg-row"><label>To :<span style={{ color: '#c00' }}>*</span></label><input type="text" /></div>
              <div className="fg-row"><label>Cc :</label><input type="text" /></div>
              <div className="fg-row"><label>Group Name :</label><select><option>--Select--</option></select></div>
              <div className="fg-row"><label>Attachment :</label><div><input type="text" /><button className="btn btn-ghost btn-sm">Browse</button></div></div>
              <div className="fg-row"><label>Subject :</label><input type="text" /></div>
              <div className="fg-row"><label>Template :</label><div><select><option>None</option></select><select style={{ maxWidth: 90 }}><option>None</option></select></div></div>
              <div className="fg-row"><label>Message :</label><textarea /></div>
            </div>
            <div className="sf-col">
              <div className="fg-row"><label>Search Contact By :</label><select><option>All</option></select></div>
              <div className="fg-row"><label>Select Contact By :</label><div><select><option>Contact Name</option></select><input type="text" style={{ maxWidth: 110 }} /></div></div>
              <div className="fg-row"><label>Group :</label><select><option>--Select--</option></select></div>
              <div className="fg-row"><label>Group Name :</label><input type="text" /></div>
              <div className="contact-grid" style={{ minHeight: 110 }}>
                <table>
                  <thead><tr><th>Sel...</th><th>Name</th><th>EmailID</th></tr></thead>
                  <tbody />
                </table>
              </div>
            </div>
            <div className="sf-actions">
              <div className="grp">
                <button className="btn btn-ghost btn-sm">Update Template</button>
                <button className="btn btn-ghost btn-sm">Save Template</button>
                <button className="btn btn-primary btn-sm">Send</button>
                <button className="btn btn-ghost btn-sm">Reset</button>
              </div>
              <div className="grp">
                <button className="btn btn-ghost btn-sm">Update Group</button>
                <button className="btn btn-ghost btn-sm">Create Group</button>
                <button className="btn btn-ghost btn-sm">Clear</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ================= SCRATCH PAD ================= */
export function ScratchPad() {
  return (
    <div className="scratch-body" style={{ width: 300 }}>
      <textarea />
    </div>
  );
}

/* ================= SEARCH CONTACT ================= */
export function SearchContact() {
  const [internal, setInternal] = useState(false);
  const [sel, setSel] = useState(0);
  const rows = internal ? D.internalContacts : D.externalContacts;

  return (
    <div style={{ width: 400 }}>
      <div className="sc-form">
        <div style={{ display: 'flex' }}>
          <div style={{ flex: 1 }}>
            <div className="fg-row">
              <label>Category Type :</label>
              <select>
                <option>General Public</option><option>Firebrigade</option>
                <option>Hospital</option><option>Police</option><option>Other</option>
              </select>
            </div>
            <div className="fg-row"><label>Contact Number/Name :</label><input type="text" /></div>
          </div>
          <div className="sc-radio">
            <label><input type="radio" name="scint" checked={!internal} onChange={() => { setInternal(false); setSel(0); }} /> External Contact</label>
            <label><input type="radio" name="scint" checked={internal} onChange={() => { setInternal(true); setSel(0); }} /> Internal Contact</label>
          </div>
        </div>
      </div>
      <div className="sc-results">
        <table className="tbl">
          <thead><tr><th>Name</th><th>Mobile_Number</th></tr></thead>
          <tbody>
            {rows.map((c, i) => (
              <tr key={i} className={i === sel ? 'sel' : ''} onClick={() => setSel(i)}>
                <td>{c.name}</td><td>{c.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= VIDEO STREAM ================= */
export function VideoStream() {
  const cams = ['CAM 01 - Fanda Toll', 'CAM 02 - Dhamnod', 'CAM 03 - Chakrawad', 'CAM 04 - Nayagaon'];
  return (
    <div className="vs-body" style={{ width: 480 }}>
      {cams.map((c, i) => (
        <div className="vs-cam" key={c}>
          <span className="vs-label">{c}</span>
          {i < 2 && <span className="live-dot" />}
          <span className={i < 2 ? '' : 'vs-off'}>{i < 2 ? 'LIVE' : 'NO SIGNAL'}</span>
        </div>
      ))}
    </div>
  );
}
