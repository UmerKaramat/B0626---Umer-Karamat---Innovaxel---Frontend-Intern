import { useState, useEffect } from 'react';
import Header from './components/Header';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseSummary from './components/ExpenseSummary';

import './App.css';

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem('expenses');
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  return (
    <div className="min-h-screen bg-gray-100 pb-12">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <ExpenseForm
              key={editingExpense ? editingExpense.id : 'new'}
              expenses={expenses}
              setExpenses={setExpenses}
              editingExpense={editingExpense}
              setEditingExpense={setEditingExpense}
            />
          </div>
          <div>
            <ExpenseSummary expenses={expenses} />
          </div>
          <div className="md:col-span-2">
            <ExpenseList
              expenses={expenses}
              setExpenses={setExpenses}
              setEditingExpense={setEditingExpense}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
