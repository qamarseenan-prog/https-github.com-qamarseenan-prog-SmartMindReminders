export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export enum Category {
  WORK = 'WORK',
  PERSONAL = 'PERSONAL',
  SHOPPING = 'SHOPPING',
  HEALTH = 'HEALTH',
  FINANCE = 'FINANCE',
  OTHER = 'OTHER',
}

export interface Reminder {
  id: string;
  title: string;
  description?: string;
  dueTime?: string; // ISO 8601
  priority: Priority;
  category: Category;
  isCompleted: boolean;
  createdAt: string;
}

export interface AIParsedReminder {
  title: string;
  description: string;
  dueTime: string | null;
  priority: Priority;
  category: Category;
}
