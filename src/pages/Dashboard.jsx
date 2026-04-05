import { useContext } from "react";
import { AppContext } from "../context/AppContext";

import RoleToggle from "../components/RoleToggle";
import SummaryCard from "../components/SummaryCard";
import Charts from "../components/Charts";
import Filters from "../components/Filters";
import TransactionList from "../components/TransactionList";
import AddTransaction from "../components/AddTransaction";
import EditTransaction from "../components/EditTransaction";
import Insights from "../components/Insights";

const Dashboard = () => {
  const { transactions = [] } = useContext(AppContext);

  // FINANCIAL CALCULATIONS
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100">

      /* SIDEBAR  */
      <div className="w-60 bg-white h-screen shadow-lg p-4">
        <h2 className="font-bold text-xl mb-6">💰 Dashboard</h2>
        <ul className="space-y-3">
          <li className="hover:text-blue-500 cursor-pointer">Home</li>
          <li className="hover:text-blue-500 cursor-pointer">Transactions</li>
        </ul>
      </div>

      /*  MAIN CONTENT */
      <div className="flex-1 p-6 space-y-6">

        /* HEADER */
        <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow">
          <h1 className="text-2xl font-bold text-gray-800">
            💰 Finance Dashboard
          </h1>
          <RoleToggle />
        </div>

        /* SUMMARY CARDS */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SummaryCard title="Total Balance" value={balance} color="text-blue-600" />
          <SummaryCard title="Total Income" value={income} color="text-green-600" />
          <SummaryCard title="Total Expense" value={expense} color="text-red-600" />
        </div>

        /* INSIGHTS */
        <Insights transactions={transactions} />

        /* CHARTS */
        <div className="bg-white/70 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-lg p-4">
          <h2 className="font-bold mb-3">📈 Analytics</h2>
          <Charts transactions={transactions} />
        </div>

        /* ADD TRANSACTION */
        <AddTransaction />

        /* FILTERS */
        <div className="bg-white rounded-2xl shadow p-4">
          <Filters />
        </div>

        /* TRANSACTIONS */
        <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
          <h2 className="font-bold text-lg mb-3">📋 Transactions</h2>
          <TransactionList />
        </div>

        /* EDIT MODAL */
        <EditTransaction />

      </div>
    </div>
  );
};

export default Dashboard;

