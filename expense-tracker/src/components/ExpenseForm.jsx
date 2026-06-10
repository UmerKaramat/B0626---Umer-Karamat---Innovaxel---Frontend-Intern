import { useState } from 'react';

export default function ExpenseForm({ setExpenses, editingExpense, setEditingExpense }) {
  const [title, setTitle] = useState(editingExpense ? editingExpense.title : '');
  const [amount, setAmount] = useState(editingExpense ? editingExpense.amount.toString() : '');
  const [category, setCategory] = useState(editingExpense ? editingExpense.category : '');
  const [date, setDate] = useState(editingExpense ? editingExpense.date : '');
  const [notes, setNotes] = useState(editingExpense && editingExpense.notes ? editingExpense.notes : '');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation: title, amount, category, date are required
    if (!title.trim() || !amount || !category || !date) {
      alert('Please fill out all required fields: Title, Amount, Category, and Date.');
      return;
    }

    // Amount must be greater than 0
    const parsedAmount = Number(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Amount must be a number greater than 0.');
      return;
    }

    if (editingExpense) {
      // Update existing expense in the array using map
      setExpenses((prevExpenses) =>
        prevExpenses.map((expense) =>
          expense.id === editingExpense.id
            ? {
                ...expense,
                title: title.trim(),
                amount: parsedAmount,
                category,
                date,
                notes: notes.trim(),
              }
            : expense
        )
      );
      // Clear editingExpense
      setEditingExpense(null);
    } else {
      // Create new expense object
      const newExpense = {
        id: Date.now(),
        title: title.trim(),
        amount: parsedAmount,
        category,
        date,
        notes: notes.trim(),
      };

      // Append to expenses array
      setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
    }

    // Reset form fields
    setTitle('');
    setAmount('');
    setCategory('');
    setDate('');
    setNotes('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border-t-4 border-t-indigo-600 rounded-lg shadow-sm p-6 mb-4 space-y-4 max-w-md mx-auto">
      <h3 className="text-lg font-bold text-gray-800">
        {editingExpense ? '✏️ Edit Expense' : '➕ Add New Expense'}
      </h3>

      <div>
        <label className="block mb-1 text-xs font-bold uppercase tracking-wider text-gray-500">Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-200 rounded p-2.5 w-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          placeholder="e.g. Groceries"
        />
      </div>

      <div>
        <label className="block mb-1 text-xs font-bold uppercase tracking-wider text-gray-500">Amount *</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border border-gray-200 rounded p-2.5 w-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          placeholder="0.00"
        />
      </div>

      <div>
        <label className="block mb-1 text-xs font-bold uppercase tracking-wider text-gray-500">Category *</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-200 rounded p-2.5 w-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
        >
          <option value="">Select a Category</option>
          <option value="Food">Food</option>
          <option value="Rent">Rent</option>
          <option value="Utilities">Utilities</option>
          <option value="Transportation">Transportation</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label className="block mb-1 text-xs font-bold uppercase tracking-wider text-gray-500">Date *</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border border-gray-200 rounded p-2.5 w-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
        />
      </div>

      <div>
        <label className="block mb-1 text-xs font-bold uppercase tracking-wider text-gray-500">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="border border-gray-200 rounded p-2.5 w-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          placeholder="Optional notes"
          rows="3"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded p-2.5 w-full cursor-pointer transition-colors shadow-sm text-sm"
        >
          {editingExpense ? 'Update Expense' : 'Add Expense'}
        </button>
        {editingExpense && (
          <button
            type="button"
            onClick={() => setEditingExpense(null)}
            className="border border-gray-300 text-gray-700 hover:bg-gray-50 rounded p-2.5 w-full font-semibold cursor-pointer transition-colors text-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
