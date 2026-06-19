import { useMemo } from "react";

function Summary({ expenses }) {
  const today =
    new Date().toISOString().split("T")[0];

  const currentMonth =
    new Date().getMonth();

  const monthName =
    new Date().toLocaleString(
      "default",
      {
        month: "long",
      }
    );

  const todayTotal = useMemo(() => {
    return expenses
      .filter(
        (item) => item.date === today
      )
      .reduce(
        (sum, item) =>
          sum + item.amount,
        0
      );
  }, [expenses]);

  const monthlyExpenses =
    expenses.filter(
      (item) =>
        new Date(
          item.date
        ).getMonth() === currentMonth
    );

  const monthlyTotal =
    monthlyExpenses.reduce(
      (sum, item) =>
        sum + item.amount,
      0
    );

  const monthlyTransactions =
    monthlyExpenses.length;

  const mostUsedCategory =
    useMemo(() => {
      if (expenses.length === 0)
        return "None";

      const count = {};

      expenses.forEach((item) => {
        count[item.category] =
          (count[item.category] || 0) +
          1;
      });

      return Object.keys(count).reduce(
        (a, b) =>
          count[a] > count[b]
            ? a
            : b
      );
    }, [expenses]);

  const todayExpenses =
    expenses.filter(
      (item) => item.date === today
    );

  return (
    <div className="container">
      <div className="hero-card">
        <h1>
          📊 {monthName} Expense Summary
        </h1>

        <p>
          Analyze your spending and
          monitor your expenses.
        </p>
      </div>

      <div className="summary-grid">
        <div className="summary-card card1">
          <h4>Today's Expense</h4>
          <h2>₹{todayTotal}</h2>
        </div>

        <div className="summary-card card2">
          <h4>Monthly Expense</h4>
          <h2>₹{monthlyTotal}</h2>
        </div>

        <div className="summary-card card3">
          <h4>Most Used Category</h4>
          <h2>{mostUsedCategory}</h2>
        </div>

        <div className="summary-card card4">
          <h4>Transactions</h4>
          <h2>{monthlyTransactions}</h2>
        </div>
      </div>

      <div className="card">
        <h2>📅 Today's Expenses</h2>

        {todayExpenses.length === 0 ? (
          <p>No expenses today.</p>
        ) : (
          todayExpenses.map((expense) => (
            <div
              className="expense-item"
              key={expense.id}
            >
              <div>
                <h4>{expense.name}</h4>
                <p>{expense.category}</p>
              </div>

              <h3>
                ₹{expense.amount}
              </h3>
            </div>
          ))
        )}
      </div>

      <div className="card">
        <h2>📜 Expense History</h2>

        {expenses.length === 0 ? (
          <p>No expenses added.</p>
        ) : (
          expenses
            .slice()
            .reverse()
            .map((expense) => (
              <div
                className="expense-item"
                key={expense.id}
              >
                <div>
                  <h4>{expense.name}</h4>

                  <p>
                    {expense.category}
                  </p>

                  <small>
                    {new Date(
                      expense.date
                    ).toLocaleDateString()}
                  </small>
                </div>

                <h3>
                  ₹{expense.amount}
                </h3>
              </div>
            ))
        )}
      </div>
    </div>
  );
}

export default Summary;