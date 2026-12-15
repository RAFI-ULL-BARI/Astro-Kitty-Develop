// Sky maths that runs in the browser, so Sky Tonight works without the backend.
// The same formulas as backend/astrokitty/sky.py: NASA JPL "Approximate Positions of the Planets"
// (E. M. Standish, valid 1800-2050). Good to about a degree, plenty for finding Mars by eye.
const AU_KM = 149597870.7, LIGHT_KM_S = 299792.458, J2000 = 2451545.0
const RAD = Math.PI / 180, OBLIQUITY = 23.43928 * RAD
const ELEMENTS = {
  earth: [[1.00000261, 0.00000562], [0.01671123, -0.00004392], [-0.00001531, -0.01294668],
    [100.46457166, 35999.37244981], [102.93768193, 0.32327364], [0, 0]],
  mars: [[1.52371034, 0.00001847], [0.09339410, 0.00007882], [1.84969142, -0.00813131],
    [-4.55343205, 19140.30268499], [-23.94362959, 0.44441088], [49.55953891, -0.29257343]],
}
const mod = (a, n) => ((a % n) + n) % n

export const julianDay = date => date.getTime() / 86400000 + 2440587.5

// Ecliptic x, y, z in AU.
export function heliocentric(planet, jd) {
  const t = (jd - J2000) / 36525
  const [a, e, inc, meanLong, peri, node] = ELEMENTS[planet].map(([v, rate]) => v + rate * t)
  const w = (peri - node) * RAD
  const m = (mod(meanLong - peri + 180, 360) - 180) * RAD
  let E = m + e * Math.sin(m)
  for (let i = 0; i < 10; i++) E -= (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E))
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E)
  const cw = Math.cos(w), sw = Math.sin(w), cn = Math.cos(node * RAD), sn = Math.sin(node * RAD), ci = Math.cos(inc * RAD), si = Math.sin(inc * RAD)
  return [
    (cw * cn - sw * sn * ci) * xp + (-sw * cn - cw * sn * ci) * yp,
    (cw * sn + sw * cn * ci) * xp + (-sw * sn + cw * cn * ci) * yp,
    sw * si * xp + cw * si * yp,
  ]
}

const COMPASS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']

// Where Mars is in the sky for someone at (lat, lon), and how far away it is.
export function marsInSky(lat, lon, date = new Date()) {
  const jd = julianDay(date)
  const [ex, ey, ez] = heliocentric('earth', jd), [mx, my, mz] = heliocentric('mars', jd)
  const x = mx - ex, y = my - ey, z = mz - ez
  const ye = y * Math.cos(OBLIQUITY) - z * Math.sin(OBLIQUITY)
  const ze = y * Math.sin(OBLIQUITY) + z * Math.cos(OBLIQUITY)
  const ra = Math.atan2(ye, x), dec = Math.atan2(ze, Math.hypot(x, ye))
  const gmst = mod(280.46061837 + 360.98564736629 * (jd - J2000), 360) * RAD
  const h = gmst + lon * RAD - ra, phi = lat * RAD
  const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(h))
  const az = mod(Math.atan2(-Math.sin(h), Math.tan(dec) * Math.cos(phi) - Math.sin(phi) * Math.cos(h)) / RAD, 360)
  const distance = Math.hypot(x, y, z) * AU_KM
  return {
    altitude_deg: Math.round(alt / RAD * 10) / 10,
    azimuth_deg: Math.round(az * 10) / 10,
    direction: COMPASS[Math.floor((az + 22.5) / 45) % 8],
    visible: alt / RAD > 5,
    distance_km: Math.round(distance),
    light_minutes: Math.round(distance / LIGHT_KM_S / 60 * 10) / 10,
  }
}

// How far Mars is ahead of Earth around the Sun, in degrees.
function leadAngle(jd) {
  const [ex, ey] = heliocentric('earth', jd), [mx, my] = heliocentric('mars', jd)
  return mod((Math.atan2(my, mx) - Math.atan2(ey, ex)) / RAD, 360)
}

// Next Hohmann-transfer launch windows: Mars about 44 degrees ahead of Earth (a 259-day trip).
export function launchWindows(from = new Date(), count = 3) {
  const start = Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate())
  const jd = start / 86400000 + 2440587.5
  const out = [], iso = ms => new Date(ms).toISOString().slice(0, 10)
  let prev = leadAngle(jd)
  for (let day = 1; out.length < count && day < 3650; day++) {
    const cur = leadAngle(jd + day)
    if (prev >= 44 && 44 > cur && prev - cur < 180) out.push({launch: iso(start + day * 864e5), arrive: iso(start + (day + 259) * 864e5), trip_days: 259})
    prev = cur
  }
  return out
}

// The nearest city in a list of [name, lat, lon], for flyover times worked out ahead of time.
export function nearestCity(lat, lon, cities) {
  let best = null
  for (const [name, clat, clon] of cities) {
    const p1 = lat * RAD, p2 = clat * RAD, dl = (clon - lon) * RAD
    const d = Math.acos(Math.min(1, Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dl))) * 6371
    if (!best || d < best.km) best = {name, km: d}
  }
  return best
}
