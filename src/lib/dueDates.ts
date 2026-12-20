export type DueDates = Record<string, string>;

const STORAGE_KEY = 'task-planner-due-dates';
const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const isDateKey = (value: unknown): value is string =>
  typeof value === 'string' && DATE_KEY_PATTERN.test(value);

export function loadDueDates(): DueDates {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};

    const dueDates: DueDates = {};
    for (const [taskId, dueDate] of Object.entries(parsed as Record<string, unknown>)) {
      if (isDateKey(dueDate)) dueDates[taskId] = dueDate;
    }
    return dueDates;
  } catch {
    return {};
  }
}

export function persistDueDates(dueDates: DueDates): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(dueDates));
  } catch {
    // Storage may be unavailable — tasks must keep working without persistence.
  }
}
