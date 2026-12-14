import cartIcon from '../assets/images/icon-add-to-cart.svg';
import '../styles.css';

function ProductCard({item, cartItems, onAddTo,
                      increaseQuantity, decreaseQuantity}){


    
    const currentCartItem = cartItems.find(cartItem => cartItem.name == item.name)
    const isInCart = !!currentCartItem
    const quantity = currentCartItem ? currentCartItem.quantity : 0

    return (
        <article className="product-card" data-product={item.category}>
          <div className="product-image-wrap">
            <img className="product-image" src={item.image.desktop} alt={item.alt} />

          {isInCart ? (<div className="quantity-selector">
                        <button type="button" className="qty-btn"
                                aria-label="Decrease quantity"
                                onClick={() => {decreaseQuantity(item)
                                }}>

                          <img src="./assets/images/icon-decrement-quantity.svg" alt="" aria-hidden="true" />
                        </button>

                        <span className="qty-value">{quantity}</span>

                        <button type="button" className="qty-btn"
                                aria-label="Increase quantity"
                                onClick={() => {increaseQuantity(item)
                                }}>
                          
                          <img src="./assets/images/icon-increment-quantity.svg" alt="" aria-hidden="true" />
                        </button>
                      </div>):
                      (<button className="add-to-cart-button" type="button" onClick={() => {
                        onAddTo(item);
                
                        }}>
                        <img className="cart-icon" src={cartIcon} alt="" aria-hidden="true" /> Add to Cart
                      </button>)
          }

          </div>
          <div className="product-info">
            <p className="product-category">{item.category}</p>
            <h2>{item.name}</h2>
            <p className="product-price">${item.price.toFixed(2)}</p>
          </div>
        </article>
    )
}

export default ProductCard;