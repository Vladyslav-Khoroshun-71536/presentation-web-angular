import { Task, Category } from '../core/task.models';

export interface TaskStatistics {
  total: number;
  completed: number;
  incomplete: number;
  percentCompleted: number;
  perCategory: { name: string; count: number }[];
}

export function calculateStatistics(tasks: Task[], categories: Category[]): TaskStatistics {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const percentCompleted = total === 0 ? 0 : Math.round((completed / total) * 1000) / 10;
  const perCategory = categories.map((c) => ({
    name: c.name,
    count: tasks.filter((t) => t.category_id === c.id).length,
  }));
  const uncategorized = tasks.filter((t) => t.category_id === null).length;
  if (uncategorized > 0) {
    perCategory.push({ name: 'No category', count: uncategorized });
  }
  return { total, completed, incomplete: total - completed, percentCompleted, perCategory };
}
