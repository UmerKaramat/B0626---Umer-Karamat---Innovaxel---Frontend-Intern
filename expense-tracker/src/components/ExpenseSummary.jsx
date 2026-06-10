import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ExpenseSummary({ expenses }) {
  // Early return if there are no expenses to summarize
  if (!expenses || expenses.length === 0) {
    return (
      <div className="max-w-md mx-auto my-6 border border-gray-300 rounded p-4 bg-white shadow-sm text-center">
        <h3 className="text-lg font-bold text-gray-800 border-b border-gray-200 pb-2 text-left mb-4">
          Expense Summary
        </h3>
        <p className="text-sm text-gray-500 italic py-4">No expenses recorded yet.</p>
      </div>
    );
  }

  // Calculate total amount spent
  const totalSpent = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

  // Group total amounts by category
  const categoryTotals = expenses.reduce((acc, expense) => {
    const { category, amount } = expense;
    acc[category] = (acc[category] || 0) + Number(amount);
    return acc;
  }, {});

  // Format category totals for Recharts
  const chartData = Object.entries(categoryTotals).map(([category, amount]) => ({
    name: category,
    value: Number(amount.toFixed(2))
  }));

  const COLORS = ['#F59E0B', '#3B82F6', '#06B6D4', '#10B981', '#8B5CF6', '#6B7280'];

  return (
    <div className="max-w-md mx-auto my-6 border border-gray-300 rounded p-4 bg-white shadow-sm space-y-4">
      <h3 className="text-lg font-bold text-gray-800 border-b border-gray-200 pb-2">
        Expense Summary
      </h3>

      <div className="flex justify-between items-center bg-gray-50 p-3 rounded">
        <span className="text-sm font-semibold text-gray-600">Total Spent</span>
        <span className="text-xl font-bold text-gray-900">${totalSpent.toFixed(2)}</span>
      </div>

      <div className="flex justify-center" style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={65}
              fill="#3b82f6"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
            <Legend verticalAlign="bottom" iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          By Category
        </h4>
        <ul className="divide-y divide-gray-100">
          {chartData.map(({ name, value }) => (
            <li key={name} className="flex justify-between py-2 text-sm">
              <span className="text-gray-700 font-medium">{name}</span>
              <span className="text-gray-900 font-semibold">${value.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
