import { createContext, useState, useContext } from "react";
import { getProductById } from "../data/products";

const CardContext = createContext(null);

export default function CardProvider({ children }) {
  const [cardItems, setCardItems] = useState([]);

  function addCard(productId) {
    setCardItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === productId);

      if (existing) {
        return currentItems.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          id: productId,
          quantity: 1,
        },
      ];
    });
  }

  function getCardItemsWithProducts() {
    return cardItems
      .map((item) => ({ ...item, product: getProductById(item.id) }))
      .filter((item) => item.product);
  }

  function removeFromCard (productId) {
    setCardItems(cardItems.filter((item) => item.id !== productId))
  }

  function updateQuantity(productId, quantity) {
    if(quantity <= 0) {
      removeFromCard(productId)
      return;
    }

    setCardItems(
      cardItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  }

  function getCardTotal() {
    const total = cardItems.reduce((total, item) => {
      const product = getProductById(item.id);
      return total + (product ? product.price * item.quantity : 0)
    }, 0)

    return total;
  }

  function clearCard(){
    setCardItems([])
  }

  return (
    <CardContext.Provider
      value={{ cardItems, addCard, getCardItemsWithProducts, updateQuantity, removeFromCard, getCardTotal, clearCard }}
    >
      {children}
    </CardContext.Provider>
  );
}

export function useCard() {
  const context = useContext(CardContext);

  return context;
}
