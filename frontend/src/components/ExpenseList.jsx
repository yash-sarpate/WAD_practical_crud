import axios from "axios";

const API = "http://localhost:5000/api/expenses";

export default function ExpenseList({ expenses, fetchExpenses }) {

  const deleteExpense = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchExpenses();
  };

  return (
    <ul>
      {expenses.map(exp => (
        <li key={exp._id}>
          {exp.title} - ₹{exp.amount} ({exp.category})
          <button onClick={() => deleteExpense(exp._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}