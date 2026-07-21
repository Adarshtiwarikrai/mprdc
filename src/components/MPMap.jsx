import { useMemo } from 'react';

const TOWNS = [
  ['Morena', 500, 92], ['Bhind', 560, 82], ['Gwalior', 528, 118], ['Datia', 566, 138],
  ['Sheopur', 438, 130], ['Shivpuri', 505, 168], ['Tikamgarh', 620, 176], ['Chhatarpur', 680, 178],
  ['Panna', 720, 200], ['Satna', 762, 196], ['Rewa', 800, 188], ['Sidhi', 848, 210],
  ['Singrauli', 888, 202], ['Neemuch', 352, 226], ['Guna', 512, 218], ['Ashoknagar', 560, 222],
  ['Mandsaur', 368, 262], ['AgarMalwa', 420, 282], ['Rajgarh', 468, 278], ['Vidisha', 540, 268],
  ['Sagar', 610, 262], ['Damoh', 662, 258], ['Katni', 722, 262], ['Umaria', 780, 276],
  ['Shahdol', 812, 268], ['Ratlam', 342, 306], ['Ujjain', 402, 318], ['Shajapur', 448, 306],
  ['Bhopal', 528, 306], ['Raisen', 572, 322], ['Jabalpur', 700, 300], ['Anuppur', 832, 300],
  ['Jhabua', 300, 340], ['Indore', 388, 350], ['Dewas', 432, 344], ['Sehore', 500, 336],
  ['Narsinghpur', 640, 336], ['Mandla', 748, 336], ['Dindori', 782, 322], ['Dhar', 340, 366],
  ['Harda', 480, 372], ['Narmadapuram', 552, 358], ['Seoni', 692, 364], ['Alirajpur', 268, 372],
  ['Barwani', 306, 400], ['Khargone', 356, 398], ['Khandwa', 416, 396], ['Betul', 508, 402],
  ['Chhindwara', 610, 392], ['Balaghat', 730, 396], ['Burhanpur', 420, 428],
];
const NEIGHBORS = [
  ['RAJASTHAN', 300, 180], ['UTTAR PRADESH', 770, 120], ['GUJARAT', 180, 350],
  ['MAHARASHTRA', 480, 470], ['CHHATTISGARH', 900, 300],
];
const ROADS = [
  'M500,92 L528,118 L505,168 L512,218 L540,268 L528,306 L500,336 L508,402',
  'M352,226 L368,262 L342,306 L340,366 L306,400',
  'M300,340 L342,306 L402,318 L448,306 L528,306',
  'M388,350 L432,344 L480,372 L552,358 L640,336 L700,300',
  'M528,306 L572,322 L640,336 L692,364 L730,396',
  'M610,262 L662,258 L722,262 L780,276 L812,268 L848,210',
  'M566,138 L620,176 L680,178 L720,200 L762,196 L800,188',
  'M416,396 L420,428 L356,398 L306,400',
  'M528,118 L566,138 L560,222 L540,268',
  'M700,300 L722,262 L762,196',
  'M438,130 L505,168',
  'M368,262 L420,282 L468,278 L528,306',
  'M416,396 L480,372 L508,402 L610,392 L692,364',
  'M748,336 L782,322 L832,300 L812,268',
];
const OUTLINE = 'M438,110 L470,84 L492,78 L508,86 L524,72 L548,66 L572,78 L560,96 L544,104 L552,124 ' +
  'L578,130 L596,150 L632,158 L664,158 L700,170 L728,180 L760,176 L792,168 L828,180 L872,182 ' +
  'L896,196 L890,222 L862,240 L846,262 L852,286 L832,312 L804,320 L790,344 L766,352 L756,382 ' +
  'L738,412 L706,404 L676,412 L644,404 L622,412 L590,428 L556,428 L524,444 L490,452 L458,448 ' +
  'L432,452 L408,442 L380,428 L344,424 L318,416 L290,414 L262,396 L246,376 L252,356 L276,348 ' +
  'L288,330 L276,308 L296,290 L318,296 L334,276 L326,252 L342,236 L366,240 L384,222 L404,228 ' +
  'L420,210 L412,190 L426,168 L446,158 L440,136 Z';

const LEGEND_INCIDENT = [
  { label: 'Incident Open', color: '#f59e0b', shape: 'pin' },
  { label: 'In Progress', color: '#16a34a', shape: 'pin' },
];
const LEGEND_VEHICLE = [
  { label: 'Tracked', color: '#16a34a', shape: 'wifi' },
  { label: 'UnTracked', color: '#dc2626', shape: 'wifi' },
  { label: 'Available', color: '#16a34a', shape: 'car' },
  { label: 'Assigned', color: '#2563eb', shape: 'car' },
  { label: 'Enroute', color: '#dc2626', shape: 'car' },
  { label: 'Reached Incident', color: '#7c3aed', shape: 'car' },
  { label: 'Reached Hospital', color: '#a16207', shape: 'car' },
  { label: 'Other Agency', color: '#dc2626', shape: 'plus' },
];

function legendIcon(it) {
  if (it.shape === 'pin') {
    return '<svg viewBox="0 0 16 16"><path d="M8 1a5 5 0 0 0-5 5c0 3.5 5 9 5 9s5-5.5 5-9a5 5 0 0 0-5-5z" fill="' + it.color + '"/><circle cx="8" cy="6" r="2" fill="#fff"/></svg>';
  }
  if (it.shape === 'wifi') {
    return '<svg viewBox="0 0 16 16"><path d="M2 6a9 9 0 0 1 12 0M4.5 8.5a5.5 5.5 0 0 1 7 0M6.8 11a2.4 2.4 0 0 1 2.4 0" stroke="' + it.color + '" fill="none" stroke-width="1.5"/><circle cx="8" cy="13" r="1.3" fill="' + it.color + '"/></svg>';
  }
  if (it.shape === 'plus') {
    return '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="none" stroke="' + it.color + '" stroke-width="1.5"/><path d="M8 4v8M4 8h8" stroke="' + it.color + '" stroke-width="1.8"/></svg>';
  }
  return '<svg viewBox="0 0 16 16"><rect x="2" y="7" width="12" height="4.5" rx="1" fill="' + it.color + '"/><rect x="4.5" y="4.5" width="7" height="3.5" rx="1" fill="' + it.color + '"/><circle cx="5" cy="12.5" r="1.5" fill="#222"/><circle cx="11" cy="12.5" r="1.5" fill="#222"/></svg>';
}

function buildMapSvg() {
  const towns = TOWNS.map((t) =>
    '<circle cx="' + t[1] + '" cy="' + t[2] + '" r="1.7" fill="#64748b"/>' +
    '<text x="' + t[1] + '" y="' + (t[2] - 4) + '" font-size="8.5" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">' + t[0] + '</text>'
  ).join('');
  const neighbors = NEIGHBORS.map((t) =>
    '<text x="' + t[1] + '" y="' + t[2] + '" font-size="9.5" font-weight="600" fill="#94a3b8" text-anchor="middle" letter-spacing="1.5" font-family="Inter, sans-serif">' + t[0] + '</text>'
  ).join('');
  const roads = ROADS.map((d) =>
    '<path d="' + d + '" fill="none" stroke="#f6ad3b" stroke-width="2.6" stroke-linecap="round" opacity=".95"/>' +
    '<path d="' + d + '" fill="none" stroke="#fde399" stroke-width="1" stroke-linecap="round"/>'
  ).join('');
  return '<svg viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid meet">' +
    '<rect x="0" y="0" width="1000" height="520" fill="#e8eef5"/>' +
    '<path d="M120,300 Q160,340 150,400 L110,470 Q80,430 90,370 Z" fill="#cfe2f3"/>' +
    '<path d="' + OUTLINE + '" fill="#f7f5f0" stroke="#c0cad6" stroke-width="1.5"/>' +
    roads + towns + neighbors + '</svg>';
}

export default function MPMap() {
  const svg = useMemo(buildMapSvg, []);
  return (
    <>
      <div className="map-canvas" dangerouslySetInnerHTML={{ __html: svg }} />
      <div className="map-search">
        <input type="text" placeholder="Search a place or highway..." />
        <button>Search</button>
      </div>
      <div className="map-zoom">
        <button>+</button>
        <button>&#8722;</button>
      </div>
      <div className="map-coords">24.64027, 75.16038</div>
      <div className="map-legend">
        <span className="lg-label">Incident</span>
        {LEGEND_INCIDENT.map((it) => (
          <span className="legend-item" key={it.label}>
            <span dangerouslySetInnerHTML={{ __html: legendIcon(it) }} />
            {it.label}
          </span>
        ))}
        <span className="lg-label" style={{ marginLeft: 6 }}>Vehicle</span>
        {LEGEND_VEHICLE.map((it) => (
          <span className="legend-item" key={it.label}>
            <span dangerouslySetInnerHTML={{ __html: legendIcon(it) }} />
            {it.label}
          </span>
        ))}
      </div>
    </>
  );
}
