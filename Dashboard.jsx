import { useEffect, useState } from "react";
import ExpenseForm from "./ExpenseForm";

function Dashboard({
  expenses,
  addExpense,
  deleteExpense,
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loading">
        Loading Expenses...
      </div>
    );
  }

  const recentExpenses = expenses
    .slice()
    .reverse()
    .slice(0, 5);

  return (
    <div className="container">
      <div className="hero-card">
        <h1>💰 Expense Tracker</h1>

        <p>
          Record your daily expenses and
          keep track of your spending habits.
        </p>
      </div>

      <ExpenseForm addExpense={addExpense} />

      <div className="card">
        <h2>🕒 Recent Expenses</h2>

        {recentExpenses.length === 0 ? (
          <p>No expenses added yet.</p>
        ) : (
          recentExpenses.map((expense) => (
            <div
              className="expense-item"
              key={expense.id}
            >
              <div>
                <h4>{expense.name}</h4>

                <p>{expense.category}</p>

                <small>
                  {new Date(
                    expense.date
                  ).toLocaleDateString()}
                </small>
              </div>

              <div className="expense-actions">
                <h3>₹{expense.amount}</h3>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteExpense(expense.id)
                  }
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;