import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateChart } from 'celestine';
import { getWesternAstrolabeTool } from '../src/tools/get-western-astrolabe.js';
import { getWesternScopeTool } from '../src/tools/get-western-scope.js';

const localBirth = {
  year: 2000, month: 1, day: 1, hour: 0, minute: 5,
  timezone: 5.75, longitude: 85.32, latitude: 27.72,
};
const utcBirth = { ...localBirth, year: 1999, month: 12, day: 31, hour: 18, minute: 20, timezone: 0 };
const civilTime = '2000-01-01 00:05';
// At 85.32° E, local mean solar time is 3m43s behind Nepal time.
// The equation of time is about -3 minutes on January 1.
const solarTime = '1999-12-31 23:58';

async function call(tool, input) {
  const response = await tool.handler(tool.inputSchema.parse(input));
  assert.ok(!response.isError, response.content[0].text);
  return JSON.parse(response.content[0].text).result;
}

for (const useSolarTime of [undefined, false, true]) {
  test(`western natal chart uses civil time with useSolarTime=${useSolarTime}`, async () => {
    const options = useSolarTime === undefined ? {} : { useSolarTime };
    const chart = await call(getWesternAstrolabeTool, { ...localBirth, ...options });
    const expected = calculateChart({ ...utcBirth, second: 0 }, { houseSystem: 'placidus' });
    assert.equal(chart.birth.dateTime, civilTime);
    assert.equal(chart.birth.standardDateTime, civilTime);
    assert.equal(chart.birth.isTrueSolarTime, useSolarTime === true);
    assert.equal(chart.birth.trueSolarDateTime, useSolarTime ? solarTime : undefined);
    assert.equal(chart.birth.solar_time, chart.birth.trueSolarDateTime);
    const { ascendant, midheaven, descendant, imumCoeli } = expected.angles;
    assert.deepEqual(chart.angles.map(a => a.longitude),
      [ascendant.longitude, midheaven.longitude, descendant.longitude, imumCoeli.longitude]);
    assert.deepEqual(chart.planets.map(p => p.longitude), expected.planets.slice(0, 10).map(p => p.longitude));
    assert.deepEqual(chart.houses.map(h => h.longitude), expected.houses.cusps.map(h => h.longitude));
  });
}

test('solar reference follows the local calendar at the international date line', async () => {
  const noon = { ...localBirth, hour: 12, minute: 0, useSolarTime: true };
  for (const longitude of [-180, 180]) {
    const { birth } = await call(getWesternAstrolabeTool, { ...noon, latitude: -16.8, longitude, timezone: 12 });
    assert.equal(birth.trueSolarDateTime, '2000-01-01 11:56');
  }
  const { birth } = await call(getWesternAstrolabeTool, { ...noon, latitude: 1.87, longitude: -157.4, timezone: 14 });
  assert.equal(birth.trueSolarDateTime, '2000-01-01 11:27');
});

test('western transit uses the same natal chart when solar time is requested', async () => {
  const target = { targetYear: 2001, targetMonth: 1, targetDay: 1 };
  const standard = await call(getWesternScopeTool, { ...localBirth, ...target });
  const solar = await call(getWesternScopeTool, { ...localBirth, ...target, useSolarTime: true });
  assert.equal(standard.natalSummary.dateTime, civilTime);
  assert.equal(standard.natalSummary.trueSolarDateTime, undefined);
  assert.deepEqual(solar, {
    ...standard,
    natalSummary: { ...standard.natalSummary, trueSolarDateTime: solarTime },
  });
});
