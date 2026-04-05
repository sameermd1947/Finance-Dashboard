import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const TransactionList = () => {
  const { transactions, search, role, setTransactions, setEditData } =
    useContext(AppContext);

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  if (filtered.length === 0)
    return <p className="text-center">No transactions found</p>;

  return (
    <table className="w-full border mt-4">
      <thead>
        <tr className="bg-gray-100">
          <th>Date</th>
          <th>Amount</th>
          <th>Category</th>
          <th>Type</th>
          {role === "admin" && <th>Actions</th>}
        </tr>
      </thead>

      <tbody>
        {filtered.map((t) => (
          <tr key={t.id} className="text-center border-t">
            <td>{t.date}</td>
            <td className={t.type === "income" ? "text-green-500" : "text-red-500"}>
              ₹{t.amount}
            </td>
            <td>{t.category}</td>
            <td>{t.type}</td>

            {role === "admin" && (
              <td className="space-x-2">
                <button
                  onClick={() => setEditData(t)}
                  className="text-blue-500"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    setTransactions(transactions.filter((x) => x.id !== t.id))
                  }
                  className="text-red-500"
                >
                  Delete
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TransactionList;