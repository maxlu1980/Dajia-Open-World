// Writes live/weather.json (Central Weather Administration observation from the automatic station nearest to Dafa Road)
// and live/trains.json (today's trains at Dajia station, TDX). Keys come from Actions secrets; each part is skipped without its key.
// A failed fetch keeps the previous file and only logs a warning. Data: 中央氣象署開放資料平臺; 交通部 TDX (政府資料開放授權條款-第1版).
import fs from 'node:fs';
const env = k => (process.env[k] || '').trim(); // pasted secrets often carry a trailing newline or space
const CWA_API_KEY = env('CWA_API_KEY'), TDX_CLIENT_ID = env('TDX_CLIENT_ID'), TDX_CLIENT_SECRET = env('TDX_CLIENT_SECRET');
const ORIGIN = { lat: 24.3529, lon: 120.6312 };
fs.mkdirSync('live', { recursive: true });
const save = (name, data) => fs.writeFileSync(`live/${name}.json`, JSON.stringify(data) + '\n');
const read = (name) => { try { return JSON.parse(fs.readFileSync(`live/${name}.json`, 'utf8')); } catch { return null; } };
const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) && n > -90 ? n : null; };
const taipeiDate = () => new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
const km = (a, b) => { const R = 6371, r = Math.PI / 180; const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r; const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
async function getJSON(url, init) { const r = await fetch(url, init); if (!r.ok) throw new Error(`HTTP ${r.status} ${new URL(url).host}${new URL(url).pathname}`); return r.json(); }

async function weather() {
  if (!CWA_API_KEY) return console.log('weather: no CWA_API_KEY secret, skipped');
  const u = new URL('https://opendata.cwa.gov.tw/api/v1/rest/datastore/O-A0001-001'); u.searchParams.set('Authorization', CWA_API_KEY); u.searchParams.set('format', 'JSON');
  const j = await getJSON(u); const list = j?.records?.Station || []; if (!list.length) throw new Error('weather: no stations in the response (keys: ' + Object.keys(j || {}).join(',') + ')');
  const pos = (s) => { const c = (s.GeoInfo?.Coordinates || []).find(c => /WGS84/i.test(c.CoordinateName)) || (s.GeoInfo?.Coordinates || [])[0]; return c ? { lat: +c.StationLatitude, lon: +c.StationLongitude } : null; };
  const ranked = list.map(s => ({ s, p: pos(s) })).filter(x => x.p && num(x.s.WeatherElement?.AirTemperature) != null).map(x => ({ ...x, d: km(ORIGIN, x.p) })).sort((a, b) => a.d - b.d);
  if (!ranked.length) throw new Error('weather: no station with a valid temperature');
  const { s, d } = ranked[0], w = s.WeatherElement || {};
  const text = typeof w.Weather === 'string' && !/^-?99/.test(w.Weather) ? w.Weather : null;
  save('weather', { source: '中央氣象署', station: s.StationName, stationId: s.StationId, distanceKm: Math.round(d * 10) / 10, obsTime: s.ObsTime?.DateTime ?? null, weather: text,
    temp: num(w.AirTemperature), rh: num(w.RelativeHumidity), wind: num(w.WindSpeed), windDir: num(w.WindDirection), gust: num(w.GustInfo?.PeakGustSpeed), rain: num(w.Now?.Precipitation), pressure: num(w.AirPressure) });
  console.log(`weather: ok ${s.StationName} (${s.StationId}) ${d.toFixed(1)} km, ${s.ObsTime?.DateTime}`);
}
async function trains() {
  if (!TDX_CLIENT_ID || !TDX_CLIENT_SECRET) return console.log('trains: no TDX secrets, skipped');
  const today = taipeiDate(); const have = read('trains'); if (have && have.date === today && have.trains?.length) return console.log('trains: already have', today);
  const tr = await fetch('https://tdx.transportdata.tw/auth/realms/TDXConnect/protocol/openid-connect/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: TDX_CLIENT_ID, client_secret: TDX_CLIENT_SECRET }) });
  if (!tr.ok) { let why = ''; try { const e = await tr.json(); why = [e.error, e.error_description].filter(Boolean).join(': '); } catch {} throw new Error(`trains: TDX token refused (HTTP ${tr.status}${why ? ', ' + why : ''}; client id length ${TDX_CLIENT_ID.length}, secret length ${TDX_CLIENT_SECRET.length})`); }
  const tok = await tr.json();
  const H = { headers: { authorization: `Bearer ${tok.access_token}` } }; const base = 'https://tdx.transportdata.tw/api/basic/v3/Rail/TRA';
  const st = await getJSON(`${base}/Station?%24filter=${encodeURIComponent("StationName/Zh_tw eq '大甲'")}&%24format=JSON`, H); const id = st?.Stations?.[0]?.StationID; if (!id) throw new Error('trains: station id not found');
  const tt = await getJSON(`${base}/DailyStationTimetable/Today/Station/${id}?%24format=JSON`, H);
  const rows = (tt?.StationTimetables || []).flatMap(t => (t.TimeTables || []).map(x => ({ dir: t.Direction, no: x.TrainNo, type: x.TrainTypeName?.Zh_tw ?? null, dest: x.DestinationStationName?.Zh_tw ?? null, arr: x.ArrivalTime ?? null, dep: x.DepartureTime ?? null })))
    .sort((a, b) => String(a.dep || a.arr).localeCompare(String(b.dep || b.arr)));
  if (!rows.length) throw new Error('trains: empty timetable (response keys: ' + Object.keys(tt || {}).join(',') + ')');
  save('trains', { source: 'TDX 運輸資料流通服務', station: '大甲', stationId: id, date: today, trains: rows }); console.log('trains: ok', rows.length);
}
for (const job of [weather, trains]) { try { await job(); } catch (e) { console.log('::warning::' + (e?.message || e)); } }
