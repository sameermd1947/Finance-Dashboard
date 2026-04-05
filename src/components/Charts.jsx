import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell
} from "recharts";

const COLORS = ["#4CAF50", "#F44336", "#2196F3"];

const Charts = ({ transactions }) => {

  const balanceData = transactions.map((t, i) => ({
    name: t.date,
    amount: t.amount
  }));

  const categoryData = Object.values(
    transactions.reduce((acc, curr) => {
      if (curr.type === "expense") {
        acc[curr.category] = acc[curr.category] || { name: curr.category, value: 0 };
        acc[curr.category].value += curr.amount;
      }
      return acc;
    }, {})
  );

  return (
    <div className="grid md:grid-cols-2 gap-4">

      <LineChart width={300} height={250} data={balanceData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="amount" stroke="#8884d8" />
      </LineChart>

      <PieChart width={300} height={250}>
        <Pie data={categoryData} dataKey="value">
          {categoryData.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>

    </div>
  );
};

export default Charts;