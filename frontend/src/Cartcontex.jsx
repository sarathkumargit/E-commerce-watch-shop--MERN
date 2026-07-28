import React, { createContext, useState, useEffect } from 'react'


const CartContext = createContext();

export function CartProvider({children}) {

    const [cart,setCart] = useState(() => {
        const storedCart = localStorage.getItem('cart');
        return storedCart ? JSON.parse(storedCart) : [];
    });
    
    //to persist cart data in local storage whenever it changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (item) => {
        setCart((prevCart) => {
              const existingItem = prevCart.find((p) => p.id === item.id);
              if (existingItem) {
                  return prevCart.map((p) =>
                      p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
                  );
              }
              return [...prevCart, { ...item, quantity: 1 }];
        })
    }
    
    const removeFromCart = (itemId) => {
        setCart((prevCart) => prevCart
            .map((p) => (p.id !== itemId ? p : { ...p, quantity: p.quantity - 1 }))
            .filter((p) => p.quantity > 0)
        );
    };

    //to remove item from cart immediately
    const removeItemFromCart = (itemId) => {
        setCart((prevCart) => prevCart.filter((p) => p.id !== itemId));
    };
    
    // clear the entire cart
    const clearCart = () => {
        setCart([]);
    };

   // helper: robust price parser
const parsePrice = (price) => {
  if (typeof price === "number" && isFinite(price)) return price;
  if (!price) return 0;
  // convert to string and strip currency symbols, spaces, and letters,
  // keep digits, minus and dot. remove commas.
  let s = String(price).trim();
  // remove all characters except digits, dot, minus
  s = s.replace(/[^0-9.\-]/g, "");
  // if multiple dots, keep first dot only
  const parts = s.split(".");
  if (parts.length > 2) {
    const first = parts.shift();
    s = first + "." + parts.join("");
  }
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
}; 

//check the number is right right correct for sum or not
//total
   const totalItems = cart.reduce((sum, p) => sum + (p.quantity || 0),0);
   const totalPrice =cart.reduce((sum, p) => sum + (p.quantity || 0) * parsePrice(p.price),0);
   


    return (
        <CartContext.Provider
            value={{ cart, addToCart, removeFromCart, removeItemFromCart, clearCart, totalItems, totalPrice }}
        >
            {children}
        </CartContext.Provider>
    );
}
export const useCart =() => React.useContext(CartContext);


  