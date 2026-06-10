import ExpenseCard from './ExpenseCard';

export default function ExpenseList({ expenses, setExpenses, setEditingExpense }) {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="text-center p-8 border border-dashed border-gray-300 rounded-lg max-w-md mx-auto my-6 text-gray-500 font-medium">
        No expenses yet
      </div>
    );
  }

  // Sort expenses by date descending (most recent first)
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="max-w-md mx-auto my-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-800 border-b border-gray-200 pb-2">
        Expense History
      </h2>
      <div className="space-y-3">
        {sortedExpenses.map((expense) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
            expenses={expenses}
            setExpenses={setExpenses}
            setEditingExpense={setEditingExpense}
          />
        ))}
      </div>
    </div>
  );
}
