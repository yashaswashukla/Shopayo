import { useEffect, useState } from "react";
import { paymentAPI } from "../services/api";
import { format } from "date-fns";
import { useShop } from "../context/ShopContext";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentShop } = useShop();
  const shopId = currentShop?.id;

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      const response = await paymentAPI.getAll(shopId, {});
      setPayments(response.data.data);
    } catch (error) {
      console.error("Error loading payments:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Payments</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          View all payment transactions
        </p>
      </div>

      <div className="card p-0">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Invoice #</th>
                <th>Trader</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Reference</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td>
                    {format(new Date(payment.paymentDate), "dd MMM yyyy")}
                  </td>
                  <td className="font-medium">
                    {payment.invoice.invoiceNumber}
                  </td>
                  <td>{payment.trader.businessName || payment.trader.name}</td>
                  <td className="font-medium text-green-600 dark:text-green-400">
                    ₹{Number(payment.amount).toLocaleString()}
                  </td>
                  <td>
                    <span className="px-2 py-1 rounded text-xs bg-gray-100 dark:bg-gray-700">
                      {payment.paymentMethod}
                    </span>
                  </td>
                  <td className="text-sm text-gray-600 dark:text-gray-400">
                    {payment.referenceNumber || "-"}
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
