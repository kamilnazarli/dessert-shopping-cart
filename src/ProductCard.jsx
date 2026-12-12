import '../styles.css';


function ProductCard({image_src, alt, category, name, price}){

    return (
        <article className="product-card" data-product="waffle">
          <div className="product-image-wrap">
            <img className="product-image" src={image_src} alt={alt} />
            <button className="add-to-cart-button" type="button">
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