import { Text } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { closeCart, updateQuantity } from '../features/cart/cartSlice';
import '../App.css';

export function CartPopup() {
  const dispatch = useAppDispatch();

  const opened = useAppSelector((state) => state.cart.opened);
  const items = useAppSelector((state) => state.cart.items);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (!opened) return null;

  return (
    <div className="cart-popup">
      <div className="cart-popup-header">
        <Text fw={600}>Cart</Text>
        <button className="cart-close" onClick={() => dispatch(closeCart())}>
          ×
        </button>
      </div>

      {items.length === 0 ? (
        <div className="cart-popup-empty">
          <img src="/cart_empty.svg" className="cart-popup-image" />
          <p className="cart-popup-text">Your cart is empty!</p>
        </div>
      ) : (
        <div className="cart-popup-content">
          {items.map((item) => (
            <div key={item.product.id} className="cart-item">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="cart-item-image"
              />

              <div className="cart-item-info">
                <div className="cart-item-name">
                  <span className="name">{item.product.name}</span>
                </div>
                <div className="cart-item-price">
                  ${item.product.price.toFixed(2)}
                </div>
              </div>

              <div className="cart-item-quantity">
                <button
                  onClick={() =>
                    dispatch(
                      updateQuantity({
                        id: item.product.id,
                        quantity: item.quantity - 1,
                      })
                    )
                  }
                >
                  –
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    dispatch(
                      updateQuantity({
                        id: item.product.id,
                        quantity: item.quantity + 1,
                      })
                    )
                  }
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <div className="cart-total">
            <div className="divider"></div>
            <div className="cart-total-row">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
