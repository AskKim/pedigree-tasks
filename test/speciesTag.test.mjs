// SPDX-FileCopyrightText: 2024-2026 AskKim
// SPDX-License-Identifier: AGPL-3.0-or-later

import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

// The domain files import host models, which are not runnable under plain Node. Stub the host
// package and resolve extensionless local `.ts` imports so the real plugin source loads directly.
const hostStub = `
export const addDaysIso = () => '';
export const generateUuid = () => '00000000-0000-4000-8000-000000000000';
export const isTaskOpen = () => true;
export const normalizeBreedScheduleOverrides = () => [];
export const nowIsoUtc = () => '2027-01-01T00:00:00.000Z';
export const YMD_DATE = /^\\d{4}-\\d{2}-\\d{2}$/;
export const isSameSpecies = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
export const Animal = undefined;
export const WorkspaceTask = undefined;
export const BreedScheduleOverride = undefined;
export const BreedingRecord = undefined;
export const MilestoneRelativeTo = undefined;
export const SpeciesMilestoneTemplate = undefined;
export const SpeciesProfile = undefined;
`;
const stubUrl = `data:text/javascript,${encodeURIComponent(hostStub)}`;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@askkim/pedigree-host')) return { url: stubUrl, shortCircuit: true };
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      !path.extname(specifier) &&
      context.parentURL?.startsWith('file:')
    ) {
      const target = path.resolve(path.dirname(fileURLToPath(context.parentURL)), `${specifier}.ts`);
      return { url: pathToFileURL(target).href, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

const { normalizeTaskTitleForMatch } = await import('../src/plugin/src/domain/taskTitleMatch.ts');
const { findCoveringTask } = await import('../src/plugin/src/domain/taskMaster.ts');
const { planSeasonalPackTasks } = await import('../src/plugin/src/domain/seasonalTaskPacks.ts');

test('normalizes a task title by stripping a trailing species tag and trimming and lower-casing it', () => {
  assert.equal(normalizeTaskTitleForMatch('  Wean kits: Daisy [Rabbit]  '), 'wean kits: daisy');
  assert.equal(normalizeTaskTitleForMatch('Wean kits: Daisy (Rabbit)'), 'wean kits: daisy');
  assert.equal(normalizeTaskTitleForMatch('Wean kits: Daisy'), 'wean kits: daisy');
  assert.equal(normalizeTaskTitleForMatch(''), '');
  assert.equal(normalizeTaskTitleForMatch(undefined), '');
});

test('a saved task titled with the export tag covers the plain implied chore', () => {
  const implied = {
    title: 'Wean kits: Daisy',
    dueDateIso: '2027-02-01',
    linkedAnimalId: '',
    linkedAnimalName: '',
  };
  const saved = {
    id: 'task-saved',
    title: 'Wean kits: Daisy [Rabbit]',
    dueDateIso: '2027-02-01',
    linkedAnimalId: '',
    linkedAnimalName: '',
    completed: false,
  };
  assert.equal(findCoveringTask(implied, [saved])?.id, 'task-saved');
});

test('a seasonal pack skips an open saved task whose title carries the species tag', () => {
  const plan = planSeasonalPackTasks(
    'winter-freeze',
    [{ title: 'Check waterers and heated bowls [Rabbit]', species: 'Rabbit', completed: false }],
    'Rabbit',
    '2027-01-01'
  );
  assert.ok(plan.skippedTitles.includes('Check waterers and heated bowls'));
  assert.equal(
    plan.toCreate.some((task) => task.title === 'Check waterers and heated bowls'),
    false
  );
});
