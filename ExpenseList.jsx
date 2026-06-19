function ExpenseList({
  expenses,
  deleteExpense,
}) {
  return (
    <div className="card">
      <h2>Recent Expenses</h2>

      {expenses.length === 0 ? (
        <p>
          No expenses added yet.
        </p>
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
                <h4>
                  {expense.name}
                </h4>

                <p>
                  {expense.category}
                </p>

                <small>
                  {new Date(
                    expense.date
                  ).toLocaleDateString()}
                </small>
              </div>

              <div className="expense-right">
                <h3>
                  ₹{expense.amount}
                </h3>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteExpense(
                      expense.id
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))
      )}
    </div>
  );
}

export default ExpenseList;