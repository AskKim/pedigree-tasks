/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Cleans a task title before comparing two chores for duplicates.
 * PART 2 — FOR AI / DEVELOPERS:
 *
 * Strips a trailing `[Species]` or `(Species)` tag, trims, and lower-cases. The .ics calendar export
 * appends the tag (for example `Wean kits: Daisy [Rabbit]`), so a re-imported chore must still match
 * the saved plain title instead of being offered as new.
 */
export function normalizeTaskTitleForMatch(title: string | null | undefined): string {
  return (title || '')
    .replace(/\s*[\[(][^\])]*[\])]\s*$/, '')
    .trim()
    .toLowerCase();
}
