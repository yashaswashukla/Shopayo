import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { metricsAPI } from "../services/api";
import {
  TrendingUp,
  TrendingDown,
  Package,
  Users,
  AlertCircle,
  Plus,
} from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const { currentShop } = useShop();
  const shopId = currentShop?.id; // In real app, get from context/state

  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = async () => {
    try {
      const response = await metricsAPI.getShopMetrics(shopId);
      setMetrics(response.data.data);
    } catch (error) {
      console.error("Error loading metrics:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const stats = [
    {
      name: "Total Sales",
      value: `₹${metrics?.totalSales?.toLocaleString() || 0}`,
      icon: TrendingUp,
      color: "text-green-600 dark:text-green-400",
      bg: "bg-green-50 dark:bg-green-900/20",
    },
    {
      name: "Total Purchases",
      value: `₹${metrics?.totalPurchases?.toLocaleString() || 0}`,
      icon: TrendingDown,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      name: "Outstanding Receivables",
      value: `₹${metrics?.outstandingReceivables?.toLocaleString() || 0}`,
      icon: AlertCircle,
      color: "text-orange-600 dark:text-orange-400",
      bg: "bg-orange-50 dark:bg-orange-900/20",
    },
    {
      name: "Inventory Value",
      value: `₹${metrics?.inventoryValue?.toLocaleString() || 0}`,
      icon: Package,
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      name: "Total Products",
      value: metrics?.totalProducts || 0,
      icon: Package,
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50 dark:bg-indigo-900/20",
    },
    {
      name: "Total Traders",
      value: metrics?.totalTraders || 0,
      icon: Users,
      color: "text-pink-600 dark:text-pink-400",
      bg: "bg-pink-50 dark:bg-pink-900/20",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Overview of your wholesale business
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.name}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.bg} p-3 rounded-lg`}>
                  <Icon className={stat.color} size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/invoices/purchase/new"
            className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors"
          >
            <Plus
              className="text-primary-600 dark:text-primary-400"
              size={20}
            />
            <span className="font-medium text-gray-900 dark:text-gray-100">
              New Purchase
            </span>
          </Link>
          <Link
            to="/invoices/sale/new"
            className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors"
          >
            <Plus
              className="text-primary-600 dark:text-primary-400"
              size={20}
            />
            <span className="font-medium text-gray-900 dark:text-gray-100">
              New Sale
            </span>
          </Link>
          <Link
            to="/products"
            className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors"
          >
            <Plus
              className="text-primary-600 dark:text-primary-400"
              size={20}
            />
            <span className="font-medium text-gray-900 dark:text-gray-100">
              Add Product
            </span>
          </Link>
          <Link
            to="/traders"
            className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors"
          >
            <Plus
              className="text-primary-600 dark:text-primary-400"
              size={20}
            />
            <span className="font-medium text-gray-900 dark:text-gray-100">
              Add Trader
            </span>
          </Link>
        </div>
      </div>

      {/* Low Stock Alert */}
      {metrics?.lowStockProducts > 0 && (
        <div className="card bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800">
          <div className="flex items-start gap-3">
            <AlertCircle
              className="text-orange-600 dark:text-orange-400 flex-shrink-0"
              size={24}
            />
            <div>
              <h3 className="font-semibold text-orange-900 dark:text-orange-100">
                Low Stock Alert
              </h3>
              <p className="mt-1 text-sm text-orange-700 dark:text-orange-300">
                {metrics.lowStockProducts} product
                {metrics.lowStockProducts > 1 ? "s are" : " is"} running low on
                stock.{" "}
                <Link to="/inventory" className="font-medium underline">
                  View Inventory
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
