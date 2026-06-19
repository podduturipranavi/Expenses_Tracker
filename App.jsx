import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import"./App.css";
import Navbar from "./Navbar";
import Dashboard from "./Dashboard";
import Summary from "./Summary";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              expenses={expenses}
              addExpense={addExpense}
              deleteExpense={deleteExpense}
            />
          }
        />

        <Route
          path="/summary"
          element={
            <Summary expenses={expenses} />
          }
        />
      </Routes>
    </>
  );
}

export default App;