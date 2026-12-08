export interface Category {
  id: number;
  name: string;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  category_id: number | null;
  category_name: string | null;
  created_at: string;
}

export interface TaskCreateRequest {
  title: string;
  description: string | null;
  category_id: number | null;
}

export type TaskUpdateRequest = Partial<Pick<Task, 'title' | 'description' | 'completed' | 'category_id'>>;

export interface TaskFilter {
  categoryId?: number | null;
  completed?: boolean | null;
}
