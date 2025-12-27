
import { Difficulty, Assignment } from './types';

// Assignments configured for the CipherSQLStudio platform.
// Each assignment includes schema, sample data, and validation logic.
export const ASSIGNMENTS: Assignment[] = [
  {
    id: '1',
    title: 'Basic Retrieval',
    difficulty: Difficulty.EASY,
    description: 'Master the fundamentals of SELECT, FROM, and WHERE clauses.',
    question: 'Find all team members in the "Sales" department with a salary over 50,000. Ashutosh needs their names and salaries for the quarterly report.',
    sampleTables: [
      {
        tableName: 'employees',
        columns: [
          { columnName: 'id', dataType: 'INTEGER' },
          { columnName: 'name', dataType: 'TEXT' },
          { columnName: 'department', dataType: 'TEXT' },
          { columnName: 'salary', dataType: 'REAL' }
        ],
        rows: [
          { id: 1, name: 'Ashutosh', department: 'Sales', salary: 60000 },
          { id: 2, name: 'Aman', department: 'Engineering', salary: 80000 },
          { id: 3, name: 'Charlie', department: 'Sales', salary: 45000 },
          { id: 4, name: 'Diana', department: 'HR', salary: 55000 },
          { id: 5, name: 'Saurabh', department: 'Sales', salary: 72000 }
        ]
      }
    ],
    expectedOutput: {
      type: 'table',
      value: [
        { name: 'Ashutosh', salary: 60000 },
        { name: 'Saurabh', salary: 72000 }
      ]
    }
  },
  {
    id: '2',
    title: 'Relational Joins',
    difficulty: Difficulty.MEDIUM,
    description: 'Learn to combine data across multiple tables using JOIN operations.',
    question: 'Ashutosh wants to see which products are in stock. List product names and their category names where quantity is greater than 0.',
    sampleTables: [
      {
        tableName: 'products',
        columns: [
          { columnName: 'id', dataType: 'INTEGER' },
          { columnName: 'name', dataType: 'TEXT' },
          { columnName: 'category_id', dataType: 'INTEGER' },
          { columnName: 'quantity', dataType: 'INTEGER' }
        ],
        rows: [
          { id: 101, name: 'Laptop', category_id: 1, quantity: 5 },
          { id: 102, name: 'Mouse', category_id: 1, quantity: 0 },
          { id: 103, name: 'Desk Chair', category_id: 2, quantity: 12 }
        ]
      },
      {
        tableName: 'categories',
        columns: [
          { columnName: 'id', dataType: 'INTEGER' },
          { columnName: 'category_name', dataType: 'TEXT' }
        ],
        rows: [
          { id: 1, category_name: 'Electronics' },
          { id: 2, category_name: 'Furniture' }
        ]
      }
    ],
    expectedOutput: {
      type: 'table',
      value: [
        { name: 'Laptop', category_name: 'Electronics' },
        { name: 'Desk Chair', category_name: 'Furniture' }
      ]
    }
  },
  {
    id: '3',
    title: 'Advanced Aggregates',
    difficulty: Difficulty.HARD,
    description: 'Work with GROUP BY and HAVING clauses for complex data analysis.',
    question: 'Calculate the total and average salary for each department. Ashutosh only wants to see departments where the average exceeds 60,000.',
    sampleTables: [
      {
        tableName: 'employees',
        columns: [
          { columnName: 'id', dataType: 'INTEGER' },
          { columnName: 'name', dataType: 'TEXT' },
          { columnName: 'department', dataType: 'TEXT' },
          { columnName: 'salary', dataType: 'REAL' }
        ],
        rows: [
          { id: 1, name: 'Ashutosh', department: 'Sales', salary: 60000 },
          { id: 2, name: 'Bob', department: 'Engineering', salary: 90000 },
          { id: 3, name: 'Charlie', department: 'Sales', salary: 45000 },
          { id: 4, name: 'Diana', department: 'Engineering', salary: 85000 },
          { id: 5, name: 'Ethan', department: 'HR', salary: 50000 }
        ]
      }
    ],
    expectedOutput: {
      type: 'table',
      value: [
        { department: 'Engineering', total_salary: 175000, avg_salary: 87500 }
      ]
    }
  }
];
