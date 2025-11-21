import { useEffect, useState } from "react";
import { inventoryAPI } from "../services/api";
import { AlertCircle, Package } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentShop } = useShop();
  const shopId = currentShop?.id;

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      const response = await inventoryAPI.getProducts(shopId);
      setProducts(response.data.data);
    } catch (error) {
      console.error("Error loading inventory:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Inventory</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Current stock levels and inventory value
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center gap-3">
            <Package
              className="text-primary-600 dark:text-primary-400"
              size={24}
            />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Products
              </p>
              <p className="text-2xl font-bold">{products.length}</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <Package className="text-green-600 dark:text-green-400" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Stock Value
              </p>
              <p className="text-2xl font-bold">
                ₹
                {products
                  .reduce((sum, p) => sum + p.stockValue, 0)
                  .toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <AlertCircle
              className="text-orange-600 dark:text-orange-400"
              size={24}
            />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Low Stock Items
              </p>
              <p className="text-2xl font-bold">
                {products.filter((p) => p.isLowStock).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-0">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Available Stock</th>
                <th>Avg Price</th>
                <th>Stock Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className={
                    product.isLowStock
                      ? "bg-orange-50 dark:bg-orange-900/10"
                      : ""
                  }
                >
                  <td className="font-medium">{product.name}</td>
                  <td>{product.category || "-"}</td>
                  <td>
                    {product.totalStock} {product.unit}
                  </td>
                  <td>₹{product.averagePrice.toFixed(2)}</td>
                  <td>₹{product.stockValue.toLocaleString()}</td>
                  <td>
                    {product.isLowStock ? (
                      <span className="px-2 py-1 rounded text-xs bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">
                        Low Stock
                      </span>
                    ) : (
                      <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                        In Stock
                      </span>
                    )}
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
