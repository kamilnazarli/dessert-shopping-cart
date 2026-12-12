import '../styles.css';
import CartPanel from './CartPanel';

function ProductCard({image_src, alt, category,
                      name, price, onAddTo}){

    return (
        <article className="product-card" data-product={category}>
          <div className="product-image-wrap">
            <img className="product-image" src={image_src} alt={alt} />
            <button className="add-to-cart-button" type="button" onClick={() => onAddTo(
              {name: name, price: price}
            )}>
              <span className="cart-icon" aria-hidden="true">＋</span> Add to Cart
            </button>
          </div>
          <div className="product-info">
            <p className="product-category">{category}</p>
            <h2>{name}</h2>
            <p className="product-price">${price}</p>
          </div>
        </article>
    )
}

export default ProductCard;