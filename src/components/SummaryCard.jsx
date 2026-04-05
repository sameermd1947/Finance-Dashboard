import { DollarSign } from "lucide-react";

const SummaryCard = ({ title, value, color }) => {
  return (
    <div className="p-5 rounded-2xl bg-white/70 backdrop-blur-lg shadow-lg border border-gray-200 flex items-center justify-between">

      /* LEFT CONTENT */
      <div>
        <h3 className="text-gray-500 text-sm">{title}</h3>
        <p className={`text-3xl font-bold ${color}`}>₹{value}</p>
      </div>

      /* RIGHT ICON */
      <div className="bg-gray-100 p-3 rounded-full">
        <DollarSign className="text-green-500" />
      </div>

    </div>
  );
};

export default SummaryCard;