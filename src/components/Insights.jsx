const Insights = ({ transactions }) => {
  const expenses = transactions.filter(t => t.type === "expense");

  const categoryMap = {};

  expenses.forEach(t => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const topCategory = Object.entries(categoryMap)
    .sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="p-4 bg-yellow-50 rounded-xl">
      <h2 className="font-bold">📊 Insights</h2>

      {topCategory ? (
        <p>Highest spending: <b>{topCategory[0]}</b> → ₹{topCategory[1]}</p>
      ) : (
        <p>No expense data available</p>
      )}
    </div>
  );
};

export default Insights;