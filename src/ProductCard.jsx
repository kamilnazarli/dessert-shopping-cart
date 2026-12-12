import { useState } from 'react';
import '../styles.css';
import CartPanel from './CartPanel';

function ProductCard({image_src, alt, category,
                      item, onAddTo,
                      increaseQuantity, decreaseQuantity}){

    const [isInCart, setIsInCart] = useState(false)
    const [quantity, setQuantity] = useState(0)

    return (
        <article className="product-card" data-product={category}>
          <div className="product-image-wrap">
            <img className="product-image" src={image_src} alt={alt} />

          {isInCart ? (<div className="quantity-selector">
                        <button type="button" className="qty-btn"
                                aria-label="Decrease quantity"
                                onClick={() => {decreaseQuantity({name: item.name, price: item.price})
                                setQuantity((prev) => prev - 1)}}>

                          <img src="./assets/images/icon-decrement-quantity.svg" alt="" aria-hidden="true" />
                        </button>

                        <span className="qty-value">{item.quantity}</span>

                        <button type="button" className="qty-btn"
                                aria-label="Increase quantity"
                                onClick={() => increaseQuantity({item})}>
                          <img src="./assets/images/icon-increment-quantity.svg" alt="" aria-hidden="true" />
                        </button>
                      </div>):
            (<button className="add-to-cart-button" type="button" onClick={() => {
              onAddTo({name: item.name, price: item.price});
              setIsInCart(true);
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