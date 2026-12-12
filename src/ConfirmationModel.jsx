

function ConfirmationModel(){
    return(
        <div className="confirmation-modal">
            <div className="confirmation-check" aria-hidden="true">✓</div>
            <h2 id="confirmation-title">Order Confirmed</h2>
            <p className="confirmation-subtitle">We hope you enjoy your food!</p>
            <div className="confirmation-items"></div>
            <div className="confirmation-total-row">
              <span>Order Total</span>
              <strong>$0.00</strong>
            </div>
            <button className="new-order-button" type="button">Start New Order</button>
        </div>
    )
}

export default ConfirmationModel;