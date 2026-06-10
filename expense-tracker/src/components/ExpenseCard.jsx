export default function ExpenseCard({ expense, expenses, setExpenses, setEditingExpense }) {
  const { title, amount, category, date, notes } = expense;

  const handleDelete = () => {
    setExpenses(expenses.filter((item) => item.id !== expense.id));
  };

  const handleEdit = () => {
    setEditingExpense(expense);
  };

  return (
    <div className="bg-white shadow-sm rounded p-4 border flex justify-between items-start">
      <div>
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-gray-600 text-sm">Category: {category}</p>
        <p className="text-gray-500 text-xs">Date: {date}</p>
        {notes && <p className="text-gray-700 text-sm mt-2">{notes}</p>}
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className="font-semibold text-lg">${Number(amount).toFixed(2)}</span>
        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="text-blue-500 hover:text-blue-700 text-sm font-semibold cursor-pointer"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-700 text-sm font-semibold cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
