

function CartPanel({items=[]}){

    let isEmpty = items.length === 0;
    let totalQuantity = items.reduce((count, item) => count + item.quantity, 0)
    let totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    return (
    <aside className="cart-panel" aria-labelledby="cart-title">
        <h2 id="cart-title">Your Cart <span className="cart-count">({totalQuantity})</span></h2>

        {isEmpty ?  (<div className="empty-cart">
                        <div className="empty-cart-illustration" aria-hidden="true">♧</div>
                        <p>Your added items will appear here</p>
                    </div>) :
                    (<div className="cart-content">
                        <div className="cart-items">
                            {items.map((item) => 
                            
                            // let subTotal = item
                            <div class="cart-item">
                                <div class="cart-item-details">
                                  <h4 class="cart-item-name">{item.name}</h4>
                                  <div class="item-meta">
                                    <span class="cart-item-quantity">{item.quantity}x</span>
                                    <span class="cart-item-unit-price">@ ${item.price}</span>
                                    <span class="cart-item-subtotal">${item.totalPrice}</span>
                                  </div>
                                </div>

                                <button class="remove-item-button" aria-label="Remove Classic Tiramisu">
                                  ✕
                                </button>
                            </div>
                            )}
                        </div>
                        <div className="cart-total-row">
                            <span>Order Total</span>
                            <strong className="cart-total">${totalPrice}</strong>
                        </div>
                        <p className="carbon-neutral"><span aria-hidden="true">♧</span> This is a <strong>carbon-neutral</strong> delivery</p>
                        <button className="confirm-button" type="button">Confirm Order</button>
                    </div>)
        }

    </aside>)
}

export default CartPanel;