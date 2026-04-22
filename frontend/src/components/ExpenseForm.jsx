import { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/expenses";

export default function ExpenseForm({ fetchExpenses }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API, form);
    setForm({ title: "", amount: "", category: "" });
    fetchExpenses();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <input placeholder="Amount" type="number"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })} />
      <input placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })} />
      <button>Add</button>
    </form>
  );
}