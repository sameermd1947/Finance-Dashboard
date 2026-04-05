import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const AddTransaction = () => {
  const { transactions, setTransactions, role } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense"
  });

  if (role !== "admin") return null;

  const handleAdd = () => {
    const newTx = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount)
    };

    setTransactions([...transactions, newTx]);

    setForm({ date: "", amount: "", category: "", type: "expense" });
  };

  return (
    <div className="p-4 bg-white shadow rounded-xl space-y-2">
      <h2 className="font-bold">Add Transaction</h2>

      <input className="border p-2 w-full"
        placeholder="Date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <input className="border p-2 w-full"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <input className="border p-2 w-full"
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <select className="border p-2 w-full"
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add
      </button>
    </div>
  );
};

export default AddTransaction;