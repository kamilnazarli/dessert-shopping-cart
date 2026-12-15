
import emptyCartIllustration from '../assets/images/illustration-empty-cart.svg';
import carbonNeutralIcon from '../assets/images/icon-carbon-neutral.svg';

function CartPanel({items=[], totalPrice, removeItem, confirmOrder}){

    let isEmpty = items.length === 0;
    let totalQuantity = items.reduce((count, item) => count + item.quantity, 0)

    
    return (
    <aside className="cart-panel" aria-labelledby="cart-title">
        <h2 id="cart-title">Your Cart <span className="cart-count">({totalQuantity})</span></h2>

        {isEmpty ?  (<div className="empty-cart">
                        <img className="empty-cart-illustration" src={emptyCartIllustration} alt="" aria-hidden="true" />
                        <p>Your added items will appear here</p>
                    </div>) :
                    (<div className="cart-content">
                        <div className="cart-items">
                            {items.map((item) => 
                            
                            <div className="cart-item" key={item.id}>
                                <div className="cart-item-details">
                                  <h4 className="cart-item-name">{item.name}</h4>
                                  <div className="item-meta">
                                    <span className="cart-item-quantity">{item.quantity}x</span>
                                    <span className="cart-item-unit-price">@  ${item.price.toFixed(2)}</span>
                                    <span className="cart-item-subtotal">${(item.quantity * item.price).toFixed(2)}</span>
                                  </div>
                                </div>

                                <button className="remove-item-button"
                                        aria-label={item.name}
                                        onClick={() => removeItem(item)}>
                                  ✕
                                </button>
                            </div>
                            )}
                        </div>
                        <div className="cart-total-row">
                            <span>Order Total</span>
                            <strong className="cart-total">${totalPrice.toFixed(2)}</strong>
                        </div>
                        <p className="carbon-neutral"><img className="carbon-neutral-icon" src={carbonNeutralIcon} alt="" aria-hidden="true" /> This is a <strong>carbon-neutral</strong> delivery</p>
                        <button className="confirm-button"
                                type="button"
                                // onClick={() => confirmOrder()}>Confirm Order</button>
                                onClick={confirmOrder}>Confirm Order</button>
                    </div>)
        }

    </aside>)
}

export default CartPanel;