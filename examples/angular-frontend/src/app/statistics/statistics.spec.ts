import { calculateStatistics } from './statistics';
import { Task } from '../core/task.models';

const task = (id: number, completed: boolean, category_id: number | null): Task => ({
  id,
  title: `Task ${id}`,
  description: null,
  completed,
  category_id,
  category_name: null,
  created_at: '2026-12-01T10:00:00Z',
});

describe('calculateStatistics', () => {
  it('returns zeros for an empty list', () => {
    const stats = calculateStatistics([], []);
    expect(stats.total).toBe(0);
    expect(stats.percentCompleted).toBe(0);
  });

  it('counts completed tasks and tasks per category', () => {
    const categories = [
      { id: 1, name: 'University' },
      { id: 2, name: 'Work' },
    ];
    const stats = calculateStatistics(
      [task(1, true, 1), task(2, false, 1), task(3, true, 2), task(4, false, null)],
      categories,
    );
    expect(stats.total).toBe(4);
    expect(stats.completed).toBe(2);
    expect(stats.incomplete).toBe(2);
    expect(stats.percentCompleted).toBe(50);
    expect(stats.perCategory).toEqual([
      { name: 'University', count: 2 },
      { name: 'Work', count: 1 },
      { name: 'No category', count: 1 },
    ]);
  });
});
