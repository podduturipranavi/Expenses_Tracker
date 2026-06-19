import { useState } from "react";

function ExpenseForm({ addExpense }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] =
    useState("Food");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !amount ||
      !date
    ) {
      alert("Please fill all fields");
      return;
    }

    addExpense({
      id: Date.now(),
      name,
      amount: Number(amount),
      category,
      date,
    });

    setName("");
    setAmount("");
    setDate("");
    setCategory("Food");
  };

  return (
    <div className="card">
      <h2>Add New Expense</h2>

      <form onSubmit={handleSubmit}>
        <label>Expense Name</label>

        <input
          type="text"
          placeholder="Enter expense"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <label>Amount</label>

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <label>Category</label>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
        <option>🍔 Food</option>
        <option>🚌 Travel</option>
        <option>🛍 Shopping</option>
        <option>📚 Education</option>
        <option>🏥 Health</option>
        <option>🎬 Entertainment</option>
        <option>🛒 Groceries</option>
        <option>⛽ Fuel</option>
        <option>💡 Bills</option>
        <option>📦 Others</option>
        </select>

        <label>Date</label>

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
        />

        <button type="submit">
          Add Expense
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;