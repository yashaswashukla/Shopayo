import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Filter } from "lucide-react";
import { invoiceAPI } from "../services/api";
import { format } from "date-fns";
import { useShop } from "../context/ShopContext";

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ invoiceType: "", paymentStatus: "" });
  const { currentShop } = useShop();
  const shopId = currentShop?.id;

  useEffect(() => {
    loadInvoices();
  }, [filter]);

  const loadInvoices = async () => {
    try {
      const response = await invoiceAPI.getAll(shopId, filter);
      setInvoices(response.data.data);
    } catch (error) {
      console.error("Error loading invoices:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      PAID: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
      PARTIAL:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
      UNPAID: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
    };
    return colors[status] || "";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Invoices</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            View all purchase and sale invoices
          </p>
        </div>
      </div>

      <div className="card">
        <div className="flex gap-4">
          <select
            value={filter.invoiceType}
            onChange={(e) =>
              setFilter({ ...filter, invoiceType: e.target.value })
            }
            className="input-field w-48"
          >
            <option value="">All Types</option>
            <option value="PURCHASE">Purchase</option>
            <option value="SALE">Sale</option>
          </select>
          <select
            value={filter.paymentStatus}
            onChange={(e) =>
              setFilter({ ...filter, paymentStatus: e.target.value })
            }
            className="input-field w-48"
          >
            <option value="">All Status</option>
            <option value="PAID">Paid</option>
            <option value="PARTIAL">Partial</option>
            <option value="UNPAID">Unpaid</option>
          </select>
        </div>
      </div>

      <div className="card p-0">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Type</th>
                <th>Trader</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Outstanding</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="font-medium">{invoice.invoiceNumber}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        invoice.invoiceType === "PURCHASE"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
                          : "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                      }`}
                    >
                      {invoice.invoiceType}
                    </span>
                  </td>
                  <td>
                    {invoice.trader?.businessName || invoice.trader?.name}
                  </td>
                  <td>
                    {format(new Date(invoice.invoiceDate), "dd MMM yyyy")}
                  </td>
                  <td>₹{Number(invoice.totalAmount).toLocaleString()}</td>
                  <td>₹{Number(invoice.outstandingAmount).toLocaleString()}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadge(
                        invoice.paymentStatus
                      )}`}
                    >
                      {invoice.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <Link
                      to={`/invoices/${invoice.id}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      <Eye size={16} className="inline" />
                    </Link>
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
