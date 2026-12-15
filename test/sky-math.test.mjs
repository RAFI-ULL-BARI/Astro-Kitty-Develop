import test from 'node:test';
import assert from 'node:assert/strict';
import {marsInSky, launchWindows, nearestCity} from '../dist/sky-math.js';

// Expected values come from backend/astrokitty/sky.py (the same NASA JPL formulas).
test('Mars in the sky matches the backend', () => {
  const cases = [['2026-12-15T18:00:00Z', 22.82, 89.55, 18.1, 84.6, 'east', 156932689, 8.7],
    ['2027-02-01T02:30:00Z', 51.51, -0.13, 50.8, 192.6, 'south', 107323394, 6.0],
    ['2025-06-10T12:00:00Z', -33.87, 151.21, -1.2, 286.3, 'west', 265094384, 14.7]];
  for (const [when, lat, lon, alt, az, dir, km, min] of cases) {
    const m = marsInSky(lat, lon, new Date(when));
    assert.equal(m.altitude_deg, alt); assert.equal(m.azimuth_deg, az); assert.equal(m.direction, dir);
    assert.equal(m.distance_km, km); assert.equal(m.light_minutes, min);
  }
});

test('launch windows match the backend', () => {
  assert.deepEqual(launchWindows(new Date('2026-12-15T00:00:00Z'), 3).map(w => w.launch), ['2029-01-07', '2031-02-10', '2033-03-19']);
});

test('nearest city for flyover times', () => {
  const cities = [['Khulna', 22.82, 89.55], ['London', 51.51, -0.13]];
  assert.equal(nearestCity(23.0, 90.0, cities).name, 'Khulna');
  assert.equal(nearestCity(48.85, 2.35, cities).name, 'London');
});
