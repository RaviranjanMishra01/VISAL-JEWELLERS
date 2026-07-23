'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    const storedCart = localStorage.getItem('visal_cart');
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (e) {
        console.error('Failed to parse cart data:', e);
      }
    }
    const storedWishlist = localStorage.getItem('visal_wishlist');
    if (storedWishlist) {
      try {
        setWishlist(JSON.parse(storedWishlist));
      } catch (e) {
        console.error('Failed to parse wishlist data:', e);
      }
    }
  }, []);

  // Save cart and wishlist to localStorage whenever they change
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('visal_cart', JSON.stringify(cart));
      localStorage.setItem('visal_wishlist', JSON.stringify(wishlist));
    }
  }, [cart, wishlist, isMounted]);

  const addToCart = (product, quantity = 1, metal = 'yellow', size = '7') => {
    setCart((prevCart) => {
      // Check if product with same id, metal, and size already exists
      const existingItemIdx = prevCart.findIndex(
        (item) => item.id === product.id && item.metal === metal && item.size === size
      );

      if (existingItemIdx > -1) {
        // Increment quantity
        const newCart = [...prevCart];
        newCart[existingItemIdx].quantity += quantity;
        return newCart;
      } else {
        // Add new item
        const primaryImage = product.images && product.images.length > 0 ? product.images[0] : null;
        return [
          ...prevCart,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: primaryImage,
            svgType: product.svgType,
            color: product.color,
            quantity,
            metal,
            size
          }
        ];
      }
    });
    // Open drawer on add
    setCartOpen(true);
  };

  const removeFromCart = (id, metal, size) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.id === id && item.metal === metal && item.size === size))
    );
  };

  const updateQuantity = (id, metal, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id, metal, size);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.metal === metal && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some(item => item.id === product.id);
      if (exists) {
        return prevWishlist.filter(item => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  const isInWishlist = (id) => {
    return wishlist.some(item => item.id === id);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce((total, item) => {
    const priceNum = parseFloat(item.price.replace('$', '')) || 0;
    return total + priceNum * item.quantity;
  }, 0);

  const wishlistCount = wishlist.length;

  return (
    <CartContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        wishlist,
        toggleWishlist,
        isInWishlist,
        wishlistCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
