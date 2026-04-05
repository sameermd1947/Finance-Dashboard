import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";

const EditTransaction = () => {
  const { editData, setEditData, transactions, setTransactions, role } =
    useContext(AppContext);

  const [form, setForm] = useState({
  date: "",
  amount: "",
  category: "",
  type: "expense"
  });

  useEffect(() => {
    setForm(editData);
  }, [editData]);

  if (!editData || role !== "admin") return null;

  const handleUpdate = () => {
    const updated = transactions.map((t) =>
      t.id === editData.id ? { ...form, amount: Number(form.amount) } : t
    );

    setTransactions(updated);
    setEditData(null);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-4 rounded-xl space-y-2 w-80">

        <h2 className="font-bold">Edit Transaction</h2>

        <input className="border p-2 w-full"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input className="border p-2 w-full"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <input className="border p-2 w-full"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <button
          onClick={handleUpdate}
          className="bg-green-500 text-white px-4 py-2 rounded w-full"
        >
          Save
        </button>

        <button
          onClick={() => setEditData(null)}
          className="text-red-500 w-full"
        >
          Cancel
        </button>

      </div>
    </div>
  );
};

export default EditTransaction;