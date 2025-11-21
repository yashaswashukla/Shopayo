import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { traderAPI } from "../services/api";
import { format } from "date-fns";
import { ArrowLeft, Download } from "lucide-react";

export default function TraderStatement() {
  const { traderId } = useParams();
  const navigate = useNavigate();
  const [statement, setStatement] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatement();
  }, [traderId]);

  const loadStatement = async () => {
    try {
      const response = await traderAPI.getStatement(traderId, {});
      setStatement(response.data.data);
    } catch (error) {
      console.error("Error loading statement:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!statement) return <div>Statement not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate("/traders")}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400"
        >
          <ArrowLeft size={20} />
          Back to Traders
        </button>
        <button className="btn-primary">
          <Download size={16} className="inline mr-2" />
          Download PDF
        </button>
      </div>

      <div className="card">
        <div className="border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">
          <h1 className="text-2xl font-bold">{statement.traderName}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Account Statement
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Opening Balance
            </p>
            <p className="text-xl font-bold">
              ₹{statement.openingBalance.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Purchases
            </p>
            <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
              ₹{statement.totalPurchases.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Sales
            </p>
            <p className="text-xl font-bold text-green-600 dark:text-green-400">
              ₹{statement.totalSales.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Closing Balance
            </p>
            <p className="text-xl font-bold">
              ₹{statement.closingBalance.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Invoice #</th>
                <th>Description</th>
                <th className="text-right">Debit</th>
                <th className="text-right">Credit</th>
                <th className="text-right">Balance</th>
              </tr>
            </thead>
            <tbody>
              {statement.transactions.map((txn, index) => (
                <tr key={index}>
                  <td>{format(new Date(txn.date), "dd MMM yyyy")}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        txn.type === "INVOICE"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
                          : "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                      }`}
                    >
                      {txn.type}
                    </span>
                  </td>
                  <td className="font-medium">{txn.invoiceNumber}</td>
                  <td className="text-sm text-gray-600 dark:text-gray-400">
                    {txn.description}
                  </td>
                  <td className="text-right text-red-600 dark:text-red-400">
                    {txn.debit > 0 ? `₹${txn.debit.toLocaleString()}` : "-"}
                  </td>
                  <td className="text-right text-green-600 dark:text-green-400">
                    {txn.credit > 0 ? `₹${txn.credit.toLocaleString()}` : "-"}
                  </td>
                  <td className="text-right font-medium">
                    ₹{txn.balance.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
