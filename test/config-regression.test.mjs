import assert from 'node:assert/strict';
import test from 'node:test';
import { astro } from 'iztro';

import { createAstrolabe } from '../src/adapters/astro.js';
import { configureTool } from '../src/tools/configure.js';

test('chart-level configuration is applied without changing the global iztro configuration', () => {
  astro.config({ dayDivide: 'forward' });
  const previousDayDivide = astro.getConfig().dayDivide;

  const chartWithLocalConfig = createAstrolabe({
    dateType: 'solar',
    date: '1990-05-20',
    timeIndex: 12,
    gender: 'male',
    config: { dayDivide: 'current' },
  });
  const chartWithGlobalConfig = createAstrolabe({
    dateType: 'solar',
    date: '1990-05-20',
    timeIndex: 12,
    gender: 'male',
  });

  assert.notEqual(chartWithLocalConfig.lunarDate, chartWithGlobalConfig.lunarDate);
  assert.equal(astro.getConfig().dayDivide, previousDayDivide);
});

test('configure reset clears customized mutagens and brightness', async () => {
  astro.config({
    mutagens: { 甲: ['廉贞'] },
    brightness: { 紫微: ['庙'] },
    dayDivide: 'current',
  });

  await configureTool.handler({ reset: true });

  const currentConfig = astro.getConfig();
  assert.deepEqual(currentConfig.mutagens, {});
  assert.deepEqual(currentConfig.brightness, {});
});
