import { createContext, useState } from 'react';
import { useToast } from '../hooks/useToast';

const CartContext = createContext(undefined);

function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { showToast } = useToast();


    const addToCart = (product) => {
        let isNewItem = false;
        let updatedQty = 1;
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                updatedQty = existing.quantity + 1;
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: updatedQty } : item
                );
            }
            isNewItem = true;
            return [...prev, { ...product, quantity: 1 }];
        });

        if (isNewItem) {
            showToast(`Added ${product.title} to your shopping box!`, 'success');
        } else {
            showToast(`${product.title} is increased to ${updatedQty}`, 'info');
        }

        setIsCartOpen(true);
    };

    const updateQuantity = (id, delta) => {
        let targetItem = null;
        let willBeRemoved = false;


        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            targetItem = existingItem;
            if (existingItem.quantity + delta <= 0) {
                willBeRemoved = true;
            }
        }

        setCart((prev) =>
            prev
                .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
                .filter((item) => item.quantity > 0)
        );


        if (targetItem) {
            if (willBeRemoved) {
                showToast(`Removed ${targetItem.title} from basket`, 'error');
            } else if (delta > 0) {
                showToast(`Increased ${targetItem.title} quantity`, 'success');
            } else if (delta < 0) {
                showToast(`Decreased ${targetItem.title} quantity`, 'info');
            }
        }
    };

    const closeCart = () => setIsCartOpen(false);
    const openCart = () => setIsCartOpen(true);

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <CartContext.Provider value={{
            cart,
            isCartOpen,
            cartCount,
            totalPrice,
            addToCart,
            updateQuantity,
            openCart,
            closeCart
        }}>
            {children}
        </CartContext.Provider>
    );
}

export { CartContext };
export default CartProvider;