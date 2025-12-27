
import { Assignment, QueryResult } from "../types";

/**
 * Since this is a browser-only demo without a real PG backend, 
 * we simulate a SQL engine that "interprets" specific patterns
 * for the provided assignments. In a real app, this would be an API call
 * to a Node.js/PostgreSQL sandbox.
 */
export const executeQuery = async (assignment: Assignment, query: string): Promise<QueryResult> => {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 600));

  const normalizedQuery = query.toLowerCase().trim();

  // Basic validation/sanitization simulation
  if (!normalizedQuery) {
    return { success: false, error: "Query cannot be empty." };
  }

  if (normalizedQuery.includes("drop") || normalizedQuery.includes("delete") || normalizedQuery.includes("truncate")) {
    return { success: false, error: "Write-access commands are restricted in this sandbox." };
  }

  // Very simplified "mock" engine that checks if the query looks right for the assignment
  // In a production app, the backend would run this in a real PG schema.
  
  const isMatch = (keywords: string[]) => keywords.every(k => normalizedQuery.includes(k.toLowerCase()));

  try {
    // Assignment 1 Logic
    if (assignment.id === '1') {
      if (isMatch(['select', 'from employees', 'where department', 'sales', 'salary > 50000'])) {
        return {
          success: true,
          columns: ['name', 'salary'],
          data: assignment.expectedOutput.value,
          isCorrect: true
        };
      }
    }

    // Assignment 2 Logic
    if (assignment.id === '2') {
       if (isMatch(['join', 'products', 'categories', 'quantity > 0'])) {
        return {
          success: true,
          columns: ['name', 'category_name'],
          data: assignment.expectedOutput.value,
          isCorrect: true
        };
      }
    }

    // Assignment 3 Logic
    if (assignment.id === '3') {
       if (isMatch(['group by', 'avg', 'sum', 'having', '60000'])) {
        return {
          success: true,
          columns: ['department', 'total_salary', 'avg_salary'],
          data: assignment.expectedOutput.value,
          isCorrect: true
        };
      }
    }

    // Default "Incomplete" result for semi-correct queries
    if (normalizedQuery.includes("select") && normalizedQuery.includes("from")) {
        // Return first table as partial result
        const table = assignment.sampleTables[0];
        return {
            success: true,
            columns: table.columns.map(c => c.columnName),
            data: table.rows.slice(0, 3),
            isCorrect: false
        };
    }

    return { 
      success: false, 
      error: "Query executed but returned no results or has syntax issues. Try 'SELECT * FROM " + assignment.sampleTables[0].tableName + "' to start." 
    };

  } catch (err: any) {
    return { success: false, error: "Syntax error: " + err.message };
  }
};
