import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import { invoiceAPI, traderAPI, productAPI } from "../services/api";
import { useShop } from "../context/ShopContext";

export default function SaleInvoice() {
  const navigate = useNavigate();
  const [traders, setTraders] = useState([]);
  const [products, setProducts] = useState([]);
  const { currentShop } = useShop();
  const shopId = currentShop?.id;

  const [formData, setFormData] = useState({
    traderId: "",
    invoiceDate: new Date().toISOString().split("T")[0],
    items: [{ productId: "", quantity: "", rate: "", discountPercentage: 0 }],
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [tradersRes, productsRes] = await Promise.all([
        traderAPI.getAll(shopId, {}),
        productAPI.getAll(shopId, {}),
      ]);
      setTraders(tradersRes.data.data);
      setProducts(productsRes.data.data);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        { productId: "", quantity: "", rate: "", discountPercentage: 0 },
      ],
    });
  };

  const removeItem = (index) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index),
    });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        shopId,
        traderId: formData.traderId,
        invoiceType: "SALE",
        invoiceDate: formData.invoiceDate,
        items: formData.items.map((item) => ({
          productId: item.productId,
          quantity: parseFloat(item.quantity),
          rate: item.rate ? parseFloat(item.rate) : undefined,
          discountPercentage: parseFloat(item.discountPercentage) || 0,
        })),
      };
      await invoiceAPI.createSale(data);
      alert("Sale invoice created successfully!");
      navigate("/invoices");
    } catch (error) {
      console.error("Error creating invoice:", error);
      alert(error.response?.data?.message || "Error creating invoice");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">New Sale Invoice</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Create a new sale invoice (rate optional - auto-calculated with 15%
          margin)
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Invoice Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Customer *
              </label>
              <select
                required
                value={formData.traderId}
                onChange={(e) =>
                  setFormData({ ...formData, traderId: e.target.value })
                }
                className="input-field"
              >
                <option value="">Select Customer</option>
                {traders
                  .filter((t) => t.traderType !== "SUPPLIER")
                  .map((trader) => (
                    <option key={trader.id} value={trader.id}>
                      {trader.businessName || trader.name}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Date *</label>
              <input
                type="date"
                required
                value={formData.invoiceDate}
                onChange={(e) =>
                  setFormData({ ...formData, invoiceDate: e.target.value })
                }
                className="input-field"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Items</h2>
            <button
              type="button"
              onClick={addItem}
              className="btn-secondary text-sm"
            >
              <Plus size={16} className="inline mr-1" />
              Add Item
            </button>
          </div>
          <div className="space-y-4">
            {formData.items.map((item, index) => (
              <div
                key={index}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">
                      Product *
                    </label>
                    <select
                      required
                      value={item.productId}
                      onChange={(e) =>
                        updateItem(index, "productId", e.target.value)
                      }
                      className="input-field"
                    >
                      <option value="">Select Product</option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Quantity *
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.001"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(index, "quantity", e.target.value)
                      }
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Rate (Optional)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.rate}
                      onChange={(e) =>
                        updateItem(index, "rate", e.target.value)
                      }
                      className="input-field"
                      placeholder="Auto"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="btn-danger w-full"
                      disabled={formData.items.length === 1}
                    >
                      <Trash2 size={16} className="inline" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="btn-primary">
            Create Invoice
          </button>
          <button
            type="button"
            onClick={() => navigate("/invoices")}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
