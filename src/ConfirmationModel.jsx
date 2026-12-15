
import orderConfirmedIcon from '../assets/images/icon-order-confirmed.svg';

function ConfirmationModel({totalPrice, startNewOrder, items}){
    return(
        <div className="confirmation-modal">
            <img className="confirmation-check" src={orderConfirmedIcon} alt="" aria-hidden="true" />
            <h2 id="confirmation-title">Order Confirmed</h2>
            <p className="confirmation-subtitle">We hope you enjoy your food!</p>
            <div className="cart-items confirmation-items">
                        {items.map((item) => 
                        <div className="modal-item-row" key={item.id}>
                            <img className="modal-item-thumbnail" src={item.image.thumbnail} alt={item.alt} />
                            
                            <div className="modal-item-details">
                              <h4 className="modal-item-title">{item.name}</h4>
                              <div className="modal-item-meta">
                                <span className="modal-item-qty">{item.quantity}x</span>
                                <span className="modal-item-price">@  ${item.price.toFixed(2)}</span>
                              </div>
                            </div>
                            <span className="modal-item-total">${(item.price * item.quantity).toFixed(2)}</span>

                            
                        </div>
                            )}
            </div>

            <div className="confirmation-total-row">
              <span>Order Total</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>
            <button className="new-order-button" type="button" onClick={startNewOrder}>Start New Order</button>
        </div>
    )
}

export default ConfirmationModel;