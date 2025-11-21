import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { invoiceAPI } from "../services/api";
import { format } from "date-fns";
import { ArrowLeft, Download } from "lucide-react";

export default function InvoiceDetail() {
  const { invoiceId } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInvoice();
  }, [invoiceId]);

  const loadInvoice = async () => {
    try {
      const response = await invoiceAPI.getById(invoiceId);
      setInvoice(response.data.data);
    } catch (error) {
      console.error("Error loading invoice:", error);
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

  if (!invoice) return <div>Invoice not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate("/invoices")}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
        >
          <ArrowLeft size={20} />
          Back to Invoices
        </button>
        <button className="btn-primary">
          <Download size={16} className="inline mr-2" />
          Download PDF
        </button>
      </div>

      <div className="card">
        <div className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
          <div className="flex justify-between">
            <div>
              <h1 className="text-2xl font-bold">{invoice.invoiceNumber}</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {invoice.invoiceType} Invoice
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
              <p className="font-medium">
                {format(new Date(invoice.invoiceDate), "dd MMM yyyy")}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Trader Details
            </h3>
            <p className="font-medium">
              {invoice.trader.businessName || invoice.trader.name}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {invoice.trader.address}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              GSTIN: {invoice.trader.gstin}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Payment Status
            </h3>
            <span
              className={`px-3 py-1 rounded text-sm font-medium ${
                invoice.paymentStatus === "PAID"
                  ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                  : invoice.paymentStatus === "PARTIAL"
                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                  : "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
              }`}
            >
              {invoice.paymentStatus}
            </span>
          </div>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>HSN</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>Amount</th>
                <th>GST</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.productName}</td>
                  <td>{item.hsnCode}</td>
                  <td>
                    {Number(item.quantity)} {item.unit}
                  </td>
                  <td>₹{Number(item.rate).toFixed(2)}</td>
                  <td>₹{Number(item.taxableAmount).toFixed(2)}</td>
                  <td>{Number(item.gstRate)}%</td>
                  <td className="font-medium">
                    ₹{Number(item.totalAmount).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex justify-end">
          <div className="w-64 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{Number(invoice.subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>CGST:</span>
              <span>₹{Number(invoice.cgstAmount).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>SGST:</span>
              <span>₹{Number(invoice.sgstAmount).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>IGST:</span>
              <span>₹{Number(invoice.igstAmount).toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total:</span>
              <span>₹{Number(invoice.totalAmount).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-red-600 dark:text-red-400">
              <span>Outstanding:</span>
              <span>₹{Number(invoice.outstandingAmount).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
