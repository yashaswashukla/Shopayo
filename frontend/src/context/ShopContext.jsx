import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { shopAPI } from "../services/api";

const ShopContext = createContext();

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within ShopProvider");
  }
  return context;
};

export const ShopProvider = ({ children }) => {
  const { user } = useAuth();
  const [currentShop, setCurrentShop] = useState(null);
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadShops();
    }
  }, [user]);

  const loadShops = async () => {
    try {
      const response = await shopAPI.getByUser(user.id);
      const userShops = response.data.data;
      setShops(userShops);

      // Auto-select first shop or get from localStorage
      const savedShopId = localStorage.getItem("currentShopId");
      if (savedShopId && userShops.find((s) => s.id === savedShopId)) {
        setCurrentShop(userShops.find((s) => s.id === savedShopId));
      } else if (userShops.length > 0) {
        setCurrentShop(userShops[0]);
        localStorage.setItem("currentShopId", userShops[0].id);
      }
    } catch (error) {
      console.error("Error loading shops:", error);
    } finally {
      setLoading(false);
    }
  };

  const selectShop = (shop) => {
    setCurrentShop(shop);
    localStorage.setItem("currentShopId", shop.id);
  };

  const createShop = async (data) => {
    const response = await shopAPI.create({ ...data, userId: user.id });
    const newShop = response.data.data;
    setShops([...shops, newShop]);
    setCurrentShop(newShop);
    localStorage.setItem("currentShopId", newShop.id);
    return newShop;
  };

  return (
    <ShopContext.Provider
      value={{
        currentShop,
        shops,
        loading,
        selectShop,
        createShop,
        refreshShops: loadShops,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
