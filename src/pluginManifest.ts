/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Pedigree Tasks Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-tasks`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-tasks',
  version: '0.1.0-alpha.1',
  moduleId: 'tasks',
  kind: 'route-cluster',
  title: 'Pedigree Tasks Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@app/ModuleHider',
    '@engine/primitives/index',
    '@engine/render/htmlDocument',
  ]),
  sourceFileCount: 15,
  sourceFiles: Object.freeze([
    'src/components/routes/tasks.tsx',
    'src/components/TasksScreen.tsx',
    'src/components/tasksScreen/TasksScreen.tsx',
    'src/components/tasksScreen/TaskListPanel.tsx',
    'src/components/speciesHubBlocks/tasksBlock.tsx',
    'src/components/speciesDashboard/SpeciesTaskListPrintButton.tsx',
    'src/components/tasks/TasksCsvImportCard.tsx',
    'src/components/tasks/TasksPrintButton.tsx',
    'src/domain/taskListPrint.ts',
    'src/domain/tasksScreenPrint.ts',
    'src/domain/taskMaster.ts',
    'src/domain/taskSnooze.ts',
    'src/domain/taskZoneFilter.ts',
    'src/domain/seasonalTaskPacks.ts',
    'src/domain/calendarImportTasks.ts',
  ]),
});
