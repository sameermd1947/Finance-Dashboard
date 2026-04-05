# 💰 Finance Dashboard (Frontend Project)

## 📌 Overview

The **Finance Dashboard** is a modern frontend web application built using React. It helps users track their financial activities by providing insights into income, expenses, and overall balance. The dashboard includes interactive charts, transaction management, and role-based access (Admin & Viewer).

---

## 🚀 Features

### 🔹 Dashboard Overview

* Displays **Total Balance, Income, and Expenses**
* Clean and modern UI using Tailwind CSS
* Responsive layout with sidebar navigation

### 🔹 Transactions Management

* Add new transactions (Admin only)
* Edit and delete transactions
* View transaction list with:

  * Date
  * Amount
  * Category
  * Type (Income / Expense)

### 🔹 Insights

* Shows **highest spending category**
* Helps users understand spending patterns

### 🔹 Charts & Visualization

* Line chart for financial trends
* Pie chart for category-wise expense distribution
* Built using Recharts library

### 🔹 Role-Based Access

* **Admin**:

  * Can add, edit, delete transactions
* **Viewer**:

  * Can only view data

### 🔹 Search & Filter

* Search transactions by category

---

## 🛠️ Technologies Used

* ⚛️ React.js (Frontend Framework)
* 🎨 Tailwind CSS (Styling)
* 📊 Recharts (Charts & Graphs)
* 🧠 Context API (State Management)
* 💾 LocalStorage (Data Persistence)
* 🎯 Lucide React (Icons)

---

## 📁 Project Structure

```
src/
│
├── components/
│   ├── Sidebar.jsx
│   ├── SummaryCard.jsx
│   ├── Charts.jsx
│   ├── Filters.jsx
│   ├── TransactionList.jsx
│   ├── AddTransaction.jsx
│   ├── EditTransaction.jsx
│   ├── Insights.jsx
│   └── RoleToggle.jsx
│
├── context/
│   └── AppContext.jsx
│
├── data/
│   └── transactions.js
│
├── pages/
│   └── Dashboard.jsx
│
├── App.jsx
└── main.jsx
```

---

## ⚙️ How It Works

* Transactions are stored in **LocalStorage**
* Context API is used to manage global state
* Components consume data using `useContext`
* Charts dynamically update based on transactions
* Role toggle controls access to features

---

## ▶️ Installation & Setup

1. Clone the repository:

```
git clone <your-repo-link>
```

2. Navigate to project:

```
cd finance-dashboard
```

3. Install dependencies:

```
npm install
```

4. Start development server:

```
npm run dev
```

---

## 📸 UI Highlights

* Modern gradient background
* Glassmorphism cards
* Sidebar navigation with icons
* Clean and responsive layout

---

## 🔮 Future Enhancements

* 🔐 User Authentication (Login/Register)
* 🌙 Dark Mode
* 📱 Mobile Responsive Sidebar
* ☁️ Backend Integration (Node.js + MongoDB)
* 📊 Advanced analytics & reports

---

## 📚 Learning Outcomes

* Learned React component structure
* Implemented Context API for state management
* Built reusable UI components
* Integrated charts using Recharts
* Improved UI using Tailwind CSS

---

## 👨‍💻 Author

**Mohammad Sameer**

---

## ⭐ Conclusion

This project demonstrates a complete frontend dashboard with real-world features like transaction management, data visualization, and role-based access. It is suitable for showcasing frontend development skills in portfolios and interviews.

---
