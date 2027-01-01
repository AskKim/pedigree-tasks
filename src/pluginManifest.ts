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
  version: '0.1.0-alpha.4',
  moduleId: 'tasks',
  kind: 'route-cluster',
  title: 'Pedigree Tasks Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@app/ModuleHider',
    '@engine/codecs/archiveAndCsvUtils',
    '@engine/primitives/index',
    '@engine/render/htmlDocument',
    '@utils/lazyRoute',
    '@utils/useActionNotice',
    '@utils/useAsyncSubmitLock',
    '@utils/useVirtualWindow',
  ]),
  sourceFileCount: 30,
  sourceFiles: Object.freeze([
    'src/components/TasksScreen.tsx',
    'src/components/routes/tasks.tsx',
    'src/components/speciesDashboard/NewTaskForm.tsx',
    'src/components/speciesDashboard/SpeciesTaskListPrintButton.tsx',
    'src/components/speciesDashboard/TaskCheckoffTray.tsx',
    'src/components/speciesDashboard/TaskRowChrome.tsx',
    'src/components/speciesHubBlocks/tasksBlock.tsx',
    'src/components/tasks/TasksCsvImportCard.tsx',
    'src/components/tasks/TasksPrintButton.tsx',
    'src/components/tasksScreen/OverdueTasksPanel.tsx',
    'src/components/tasksScreen/RecurringChoreControls.tsx',
    'src/components/tasksScreen/SeasonalChecklistPanel.tsx',
    'src/components/tasksScreen/TaskFormSection.tsx',
    'src/components/tasksScreen/TaskListPanel.tsx',
    'src/components/tasksScreen/TaskZoneFilter.tsx',
    'src/components/tasksScreen/TasksHeaderSection.tsx',
    'src/components/tasksScreen/TasksScreen.tsx',
    'src/components/tasksScreen/TasksToolbar.tsx',
    'src/components/tasksScreen/index.ts',
    'src/components/tasksScreen/shared.ts',
    'src/domain/calendarImportTasks.ts',
    'src/domain/importers/taskCsvImport.ts',
    'src/domain/recurringChore.ts',
    'src/domain/seasonalTaskPacks.ts',
    'src/domain/taskListPrint.ts',
    'src/domain/taskMaster.ts',
    'src/domain/taskTitleMatch.ts',
    'src/domain/taskSnooze.ts',
    'src/domain/taskZoneFilter.ts',
    'src/domain/tasksScreenPrint.ts',
  ]),
});
