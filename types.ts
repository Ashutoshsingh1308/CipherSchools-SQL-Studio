
export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard'
}

export interface Column {
  columnName: string;
  dataType: string;
}

export interface TableSchema {
  tableName: string;
  columns: Column[];
  rows: any[];
}

export interface Assignment {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  question: string;
  sampleTables: TableSchema[];
  expectedOutput: {
    type: 'table' | 'single_value' | 'count';
    value: any;
  };
}

export interface QueryResult {
  success: boolean;
  data?: any[];
  columns?: string[];
  error?: string;
  isCorrect?: boolean;
}

export interface User {
  id: string;
  email: string;
  username: string;
}

export interface AssignmentProgress {
  assignmentId: string;
  lastQuery: string;
  isCompleted: boolean;
  attemptCount: number;
}
