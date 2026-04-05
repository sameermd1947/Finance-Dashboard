import { createContext, useEffect, useState } from "react";
import { transactionsData } from "../data/transactions";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : transactionsData;
  });

  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <AppContext.Provider value={{
      transactions,
      setTransactions,
      role,
      setRole,
      search,
      setSearch,
      editData,
      setEditData
    }}>
      {children}
    </AppContext.Provider>
  );
};