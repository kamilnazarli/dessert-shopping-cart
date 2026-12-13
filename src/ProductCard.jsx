import { useState } from 'react';
import '../styles.css';
import CartPanel from './CartPanel';

function ProductCard({image_src, alt, category,
                      item, cartItems, onAddTo,
                      increaseQuantity, decreaseQuantity}){

    // const [isInCart, setIsInCart] = useState(false)
    // const [quantity, setQuantity] = useState(0)
    const currentCartItem = cartItems.find(cartItem => cartItem.name == item.name)
    const isInCart = !!currentCartItem
    const quantity = currentCartItem ? currentCartItem.quantity : 0

    return (
        <article className="product-card" data-product={category}>
          <div className="product-image-wrap">
            <img className="product-image" src={image_src} alt={alt} />

          {isInCart ? (<div className="quantity-selector">
                        <button type="button" className="qty-btn"
                                aria-label="Decrease quantity"
                                onClick={() => {decreaseQuantity({name: item.name, price: item.price})
                                }}>

                          <img src="./assets/images/icon-decrement-quantity.svg" alt="" aria-hidden="true" />
                        </button>

                        <span className="qty-value">{quantity}</span>

                        <button type="button" className="qty-btn"
                                aria-label="Increase quantity"
                                onClick={() => {increaseQuantity({name: item.name, price: item.price})
                                }}>
                          
                          <img src="./assets/images/icon-increment-quantity.svg" alt="" aria-hidden="true" />
                        </button>
                      </div>):
                      (<button className="add-to-cart-button" type="button" onClick={() => {
                        onAddTo({name: item.name, price: item.price});
                
                        }}>
                        <span className="cart-icon" aria-hidden="true">＋</span> Add to Cart
                      </button>)
          }

          </div>
          <div className="product-info">
            <p className="product-category">{category}</p>
            <h2>{item.name}</h2>
            <p className="product-price">${item.price}</p>
          </div>
        </article>
    )
}

export default ProductCard;