
import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import useAuth from "../hooks/useAuth";

import {
  getCart,
  addToCart as addToCartApi,
  updateCartQuantity as updateCartQuantityApi,
  removeFromCart as removeFromCartApi,
} from "../api/cartApi";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, loading: authLoading } = useAuth();

  const userId = user?._id || user?.id || null;

  const [cartState, setCartState] = useState({
    userId: null,
    products: [],
    loading: true,
    error: null,
  });

  const requestIdRef = useRef(0);
  const activeUserRef = useRef(null);

  // ==========================================
  // DERIVED CART STATE
  // ==========================================

  const isCurrentUser =
    !authLoading &&
    !!userId &&
    cartState.userId === userId;

  const cart = isCurrentUser
    ? cartState.products
    : [];

  const loading =
    authLoading ||
    (!!userId &&
      (!isCurrentUser || cartState.loading));

  const error = isCurrentUser
    ? cartState.error
    : null;

  // ==========================================
  // FETCH CART
  // ==========================================

  const loadCart = useCallback(async () => {
    if (
      !userId ||
      activeUserRef.current !== userId
    ) {
      return;
    }

    const requestId = ++requestIdRef.current;

    try {
      const response = await getCart();

      if (
        requestId !== requestIdRef.current ||
        activeUserRef.current !== userId
      ) {
        return;
      }

      const products = response?.data?.products;

      if (!Array.isArray(products)) {
        throw new Error("Invalid cart response");
      }

      setCartState({
        userId,
        products,
        loading: false,
        error: null,
      });

      return response;

    } catch (error) {
      if (
        requestId !== requestIdRef.current ||
        activeUserRef.current !== userId
      ) {
        return;
      }

      console.error("Fetch Cart Error:", error);

      setCartState((previous) => ({
        userId,
        products:
          previous.userId === userId
            ? previous.products
            : [],
        loading: false,
        error:
          error.response?.data?.message ||
          "Unable to fetch cart",
      }));
    }
  }, [userId]);

  // ==========================================
  // MANUAL CART REFRESH
  // ==========================================

  const fetchCart = useCallback(() => {
    if (
      !userId ||
      activeUserRef.current !== userId
    ) {
      return;
    }

    setCartState((previous) => ({
      userId,
      products:
        previous.userId === userId
          ? previous.products
          : [],
      loading: true,
      error: null,
    }));

    return loadCart();
  }, [userId, loadCart]);

  // ==========================================
  // AUTHENTICATION SYNCHRONIZATION
  // ==========================================

  useEffect(() => {
    requestIdRef.current += 1;

    activeUserRef.current = null;

    if (authLoading || !userId) {
      return;
    }

    activeUserRef.current = userId;

    loadCart();

    return () => {
      requestIdRef.current += 1;
      activeUserRef.current = null;
    };
  }, [userId, authLoading, loadCart]);

  // ==========================================
  // ADD TO CART
  // ==========================================

  const addToCart = async (
    productId,
    quantity = 1
  ) => {
    try {
      if (!userId) {
        throw new Error(
          "Please login to add items to cart"
        );
      }

      const response = await addToCartApi({
        productId,
        quantity,
      });

      await fetchCart();

      return response;

    } catch (error) {
      console.error("Add To Cart Error:", error);
      throw error;
    }
  };

  // ==========================================
  // UPDATE QUANTITY
  // ==========================================

  const updateQuantity = async (
    productId,
    quantity
  ) => {
    try {
      if (!userId) {
        throw new Error(
          "Please login to update your cart"
        );
      }

      if (
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return;
      }

      const response =
        await updateCartQuantityApi(
          productId,
          quantity
        );

      await fetchCart();

      return response;

    } catch (error) {
      console.error(
        "Update Quantity Error:",
        error
      );

      throw error;
    }
  };

  // ==========================================
  // INCREASE QUANTITY
  // ==========================================

  const increaseQuantity = async (item) => {
    if (!item?.productId?._id) {
      throw new Error("Invalid cart item");
    }

    return updateQuantity(
      item.productId._id,
      Number(item.quantity) + 1
    );
  };

  // ==========================================
  // DECREASE QUANTITY
  // ==========================================

  const decreaseQuantity = async (item) => {
    if (!item?.productId?._id) {
      throw new Error("Invalid cart item");
    }

    if (Number(item.quantity) <= 1) {
      return;
    }

    return updateQuantity(
      item.productId._id,
      Number(item.quantity) - 1
    );
  };

  // ==========================================
  // REMOVE ITEM
  // ==========================================

  const removeItem = async (productId) => {
    try {
      if (!userId) {
        throw new Error(
          "Please login to update your cart"
        );
      }

      const response =
        await removeFromCartApi(productId);

      await fetchCart();

      return response;

    } catch (error) {
      console.error("Remove Cart Error:", error);
      throw error;
    }
  };

  // ==========================================
  // CART TOTAL
  // ==========================================

  const cartTotal = cart.reduce((total, item) => {
    const price =
      Number(item?.productId?.price) || 0;

    const quantity =
      Number(item?.quantity) || 0;

    return total + price * quantity;
  }, 0);

  // ==========================================
  // CART COUNT
  // ==========================================

  const cartCount = cart.reduce((total, item) => {
    return total + (Number(item?.quantity) || 0);
  }, 0);

  // ==========================================
  // CONTEXT
  // ==========================================

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,

        fetchCart,

        addToCart,

        updateQuantity,
        increaseQuantity,
        decreaseQuantity,

        removeItem,

        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;