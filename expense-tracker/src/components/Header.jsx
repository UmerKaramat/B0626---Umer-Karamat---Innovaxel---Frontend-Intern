export default function Header() {
  return (
    <header className="bg-indigo-600 text-white py-6 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-white text-indigo-600 p-2 rounded-lg shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">Expense Tracker</h1>
        </div>
        <p className="hidden sm:block text-xs md:text-sm text-indigo-100 font-semibold bg-indigo-700 px-3.5 py-1.5 rounded-full">
          Manage Your Budget
        </p>
      </div>
    </header>
  );
}
