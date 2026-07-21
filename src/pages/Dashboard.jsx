import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ARS_DATA as D } from '../data.js';
import { useBodyClass } from '../components/useBodyClass.js';

/* ---------- chart builders (SVG markup strings) ---------- */
function distChart() {
  const dist = ['Sehore', 'Chhindwara', 'Barwani', 'Tikamgarh', 'Rajgarh', 'Sidhi', 'Vidisha', 'Jhabua', 'Gwalior', 'Mandsaur', 'Dewas', 'Seoni', 'Sagar', 'Ashoknagar', 'Bhind', 'Katni', 'Betul', 'Khargone', 'Morena', 'Guna', 'Mandla', 'Khandwa'];
  let svg = '<defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#818cf8"/></linearGradient></defs>';
  for (let i = 0; i < dist.length; i++) {
    const h = 120 * Math.pow(0.9, i) + 8;
    const x = 8 + i * 20;
    svg += `<rect x="${x}" y="${150 - h}" width="14" height="${h}" rx="3" fill="url(#gb)"/>`;
    svg += `<text x="${x + 7}" y="${144 - h}" font-size="5.5" text-anchor="middle" fill="#64748b" font-family="Inter">${(4.9 - i * 0.12).toFixed(1)}K</text>`;
    svg += `<text x="${x + 7}" y="158" font-size="5.5" text-anchor="end" fill="#94a3b8" font-family="Inter" transform="rotate(-55 ${x + 7} 158)">${dist[i]}</text>`;
  }
  return svg;
}

function heatMap(w, h) {
  let out = `<rect width="${w}" height="${h}" fill="#f1f5f9"/>`;
  out += `<text x="${w - 60}" y="30" font-size="9" fill="#94a3b8" font-family="Inter">Fatehpur</text>` +
    `<text x="${w - 90}" y="55" font-size="9" fill="#94a3b8" font-family="Inter">Hamirpur</text>` +
    `<text x="${w - 55}" y="80" font-size="9" fill="#94a3b8" font-family="Inter">Allahabad</text>`;
  const rnd = (s) => { const x = Math.sin(s) * 10000; return x - Math.floor(x); };
  for (let i = 0; i < 260; i++) {
    const cx = 30 + rnd(i * 3.7) * (w - 90);
    const cy = 60 + rnd(i * 7.1) * (h - 120);
    const r = 6 + rnd(i * 1.3) * 16;
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(239,68,68,.13)"/>`;
    if (i % 3 === 0) out += `<circle cx="${cx}" cy="${cy}" r="${r * 0.4}" fill="rgba(220,38,38,.26)"/>`;
  }
  return out;
}

function yearChart() {
  const years = [['2015', 21850], ['2016', 43676], ['2017', 36226], ['2018', 39411],
    ['2019', 31855], ['2020', 26214], ['2021', 24000], ['2022', 12419],
    ['2023', 9000], ['2024', 14041], ['2025', 18000], ['2026', 16471]];
  const mx = 45000;
  let out = '<defs><linearGradient id="gy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0ea5e9"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs>';
  for (let i = 0; i < years.length; i++) {
    const h = years[i][1] / mx * 140;
    const x = 10 + i * 24;
    out += `<rect x="${x}" y="${160 - h}" width="16" height="${h}" rx="3" fill="url(#gy)"/>`;
    out += `<text x="${x + 8}" y="${154 - h}" font-size="5.2" text-anchor="middle" fill="#64748b" font-family="Inter">${years[i][1]}</text>`;
    out += `<text x="${x + 8}" y="172" font-size="6" text-anchor="middle" fill="#94a3b8" font-family="Inter">${years[i][0]}</text>`;
  }
  return out;
}

function monthChart() {
  const colors = ['#6366f1', '#0ea5e9', '#22c55e', '#f59e0b', '#a855f7', '#14b8a6', '#f97316', '#64748b', '#ec4899', '#84cc16', '#eab308', '#3b82f6'];
  const rnd = (s) => { const x = Math.sin(s) * 10000; return x - Math.floor(x); };
  let out = '';
  for (let g = 0; g < 11; g++) {
    for (let m = 0; m < 12; m++) {
      const h = 20 + rnd(g * 13 + m * 3.3) * 120;
      const x = 8 + g * 50 + m * 3.6;
      out += `<rect x="${x}" y="${160 - h}" width="2.8" rx="1" height="${h}" fill="${colors[m]}"/>`;
    }
    out += `<text x="${30 + g * 50}" y="172" font-size="6" text-anchor="middle" fill="#94a3b8" font-family="Inter">${2015 + g}</text>`;
  }
  return out;
}

function pieChart() {
  const slices = [[43.6, '#6366f1', 'HCM/MCM 4-6 Axle'], [34.98, '#0ea5e9', 'Car/Jeep/Van/Taxi'], [18.81, '#f59e0b', 'Light Commercial'], [2.07, '#22c55e', 'Motorized Two-Wh.'], [0.54, '#a855f7', 'Oversized']];
  const cx = 70, cy = 70, r = 48;
  let a0 = -Math.PI / 2, out = '';
  slices.forEach((s) => {
    const a1 = a0 + s[0] / 100 * Math.PI * 2;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    out += `<path d="M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} Z" fill="${s[1]}" stroke="#fff" stroke-width="1.5"/>`;
    a0 = a1;
  });
  out += `<circle cx="${cx}" cy="${cy}" r="26" fill="#fff"/>`;
  out += `<text x="${cx}" y="${cy + 3}" font-size="9" font-weight="700" text-anchor="middle" fill="#16233b" font-family="Inter">47.6M</text>`;
  let ly = 22;
  slices.forEach((s) => {
    out += `<rect x="145" y="${ly - 6}" width="8" height="8" rx="2" fill="${s[1]}"/>`;
    out += `<text x="158" y="${ly + 1}" font-size="6.8" fill="#475569" font-family="Inter">${s[2]} (${s[0]}%)</text>`;
    ly += 15;
  });
  return out;
}

const TABS = [
  { id: 'incidents', label: 'ARS Incidents' },
  { id: 'calls', label: 'Call Center' },
  { id: 'edi', label: 'EDI Toll Data' },
];

function Kpi({ label, value, sub, ico, tone = '' }) {
  return (
    <div className={'kpi ' + tone}>
      <div className="k-ico">{ico}</div>
      <div>
        <div className="k-label">{label}</div>
        <div className="k-value">{value}</div>
        {sub && <div className="k-label" style={{ marginTop: 2 }}>{sub}</div>}
      </div>
    </div>
  );
}

export default function Dashboard() {
  useBodyClass('dash-body');
  const [tab, setTab] = useState('incidents');

  const svgs = useMemo(() => ({
    dist: distChart(),
    heat: heatMap(520, 400),
    year: yearChart(),
    month: monthChart(),
    pie: pieChart(),
  }), []);

  return (
    <div className="dash-shell">
      <div className="dash-top">
        <div className="mprdc-logo"><span className="logo-road" /><span className="logo-text">MPRDC</span></div>
        <div className="dt-titles">
          <h1>MPRDC Public Dashboards</h1>
          <p>Accident Response System &middot; Call 1099 for Highway Emergency</p>
        </div>
        <div className="dt-actions">
          <div className="pill-tabs">
            {TABS.map((t) => (
              <button key={t.id} className={'pt' + (tab === t.id ? ' active' : '')} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
          <Link className="btn btn-ghost btn-sm" to="/">Logout</Link>
        </div>
      </div>

      {/* ===== ARS INCIDENTS ===== */}
      {tab === 'incidents' && (
        <>
          <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <Kpi label="Total Incidents" value="803K" sub="since 28 Dec 2014" ico={'\u26A0'} tone="amber" />
            <Kpi label="Top District" value="461K" sub="highest incident count" ico={'\u{1F4CD}'} />
            <Kpi label="Q2 2026" value="66.65K" sub="incidents this quarter" ico={'\u{1F4C8}'} tone="violet" />
            <Kpi label="Coverage" value="52" sub="districts monitored" ico={'\u{1F6E3}'} tone="green" />
          </div>
          <div className="dash-grid2">
            <div className="dash-panel" style={{ position: 'relative' }}>
              <h4>Districtwise Incidents</h4>
              <div className="top-district">Highest number of incidents<div className="n">461K</div></div>
              <svg className="chart-svg" viewBox="0 0 460 190" dangerouslySetInnerHTML={{ __html: svgs.dist }} />
            </div>
            <div className="dash-panel tall">
              <h4>Incidents — Heat Map</h4>
              <div className="heat-box">
                <svg style={{ width: '100%', height: '100%' }} viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice" dangerouslySetInnerHTML={{ __html: svgs.heat }} />
              </div>
            </div>
            <div className="dash-panel">
              <h4>Year-Quarterwise Incidents</h4>
              <table className="qtr-table">
                <tbody>
                  <tr><th /><th>Qtr 1</th><th>Qtr 2</th><th>Qtr 3</th><th>Qtr 4</th></tr>
                  <tr>
                    <td><strong>2026</strong></td>
                    <td><div className="qv">35.88K</div><div className="spark">&#9601;&#9603;&#9605;&#9603;</div></td>
                    <td><div className="qv">66.65K</div><div className="spark">&#9603;&#9605;&#9607;&#9605;</div></td>
                    <td><div className="qv">353</div><div className="spark">&#9601;&#9601;&#9602;</div></td>
                    <td><div className="qv" style={{ color: 'var(--faint)' }}>—</div></td>
                  </tr>
                  <tr>
                    <td><strong>2025</strong></td>
                    <td><div className="qv">98.14K</div><div className="spark">&#9605;&#9607;&#9605;&#9603;</div></td>
                    <td><div className="qv">50.07K</div><div className="spark">&#9603;&#9605;&#9603;&#9602;</div></td>
                    <td><div className="qv">48.64K</div><div className="spark">&#9603;&#9603;&#9605;&#9602;</div></td>
                    <td><div className="qv">61.98K</div><div className="spark">&#9603;&#9605;&#9605;&#9603;</div></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ===== CALL CENTER ===== */}
      {tab === 'calls' && (
        <>
          <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <Kpi label="Total Calls Received" value="336,707" sub="since 27 Dec 2014" ico={'\u{1F4DE}'} />
            <Kpi label="Calls This Year" value="31,855" ico={'\u{1F4C5}'} tone="green" />
            <Kpi label="Calls This Month" value="39" ico={'\u{1F4C6}'} tone="amber" />
            <Kpi label="Incidents Today" value="—" ico={'\u26A0'} tone="red" />
          </div>
          <div className="dash-grid2" style={{ gridTemplateColumns: '1fr 1.5fr' }}>
            <div className="dash-panel">
              <h4>Yearwise Calls Count</h4>
              <svg className="chart-svg" viewBox="0 0 300 190" dangerouslySetInnerHTML={{ __html: svgs.year }} />
            </div>
            <div className="dash-panel">
              <h4>Year-Monthwise Calls Count</h4>
              <svg className="chart-svg" viewBox="0 0 560 190" dangerouslySetInnerHTML={{ __html: svgs.month }} />
            </div>
          </div>
        </>
      )}

      {/* ===== EDI ===== */}
      {tab === 'edi' && (
        <>
          <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <Kpi label="EDI Connected Plazas" value="89" ico={'\u{1F6E3}'} tone="green" />
            <Kpi label="Total Toll Collection" value="₹8,126,104K" ico={'\u{1F4B0}'} />
            <Kpi label="Vehicle Count" value="47,627K" ico={'\u{1F698}'} tone="violet" />
            <Kpi label="Period" value="3 Months" sub="Jul 2024 – Jun 2026" ico={'\u{1F4C6}'} tone="amber" />
          </div>
          <div className="edi-grid">
            <div className="edi-filters">
              <div className="edi-list">
                <h5>Toll Plaza</h5>
                {D.ediPlazas.map((p) => <label key={p}><input type="checkbox" /> {p}</label>)}
              </div>
              <div className="edi-list">
                <h5>Vehicle Category</h5>
                {D.ediCategories.map((c) => <label key={c}><input type="checkbox" /> {c}</label>)}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="dash-panel">
                <h4>Vehicle Category Share</h4>
                <svg viewBox="0 0 235 145" style={{ width: '100%', height: 170 }} dangerouslySetInnerHTML={{ __html: svgs.pie }} />
              </div>
              <div className="dash-panel">
                <h4>Toll Plaza Collection</h4>
                <table className="qtr-table" style={{ fontSize: 11.5 }}>
                  <tbody>
                    <tr><th>Toll Plaza</th><th>Vehicles</th><th>Collection (Rs)</th></tr>
                    {D.ediRows.map((r) => (
                      <tr key={r.name}><td>{r.name}</td><td>{r.count}</td><td>{r.total}</td></tr>
                    ))}
                    <tr><td><strong>Total</strong></td><td><strong>47,626,915</strong></td><td><strong>8,126,104,11</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="dash-panel">
              <h4>Toll Wise Collection (Rs)</h4>
              {D.tollWise.map((t) => (
                <div className="bar-row" key={t.name + t.v}>
                  <span className="bl">{t.name}</span>
                  <span className="bar" style={{ width: `${t.w}%`, maxWidth: 160 }} />
                  <span className="bv">{t.v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="dash-cta">
            <a href="#" onClick={(e) => e.preventDefault()}>CITIZEN PORTAL</a>
          </div>
        </>
      )}

      <div className="powered">Powered by ARS Traffic &amp; Transport Technology (I) Pvt. Ltd. &middot; Madhya Pradesh Road Development Corporation Ltd.</div>
    </div>
  );
}
