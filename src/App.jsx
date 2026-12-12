import ProductCard from "./ProductCard";
import CartPanel from "./CartPanel";
import ConfirmationModel from "./ConfirmationModel";
import { useState } from "react";

function App() {

  const [cartItems, setCartItems] = useState([])

  function onAddToCart(product){
    setCartItems((prev) => {
      const existing = prev.find((item) => item.name === product.name);
      if (existing){
        return prev.map((item) =>
          item.name === product.name ? {...item, quantity: item.quantity + 1} : item
        )
      }
      return [...prev, {...product, quantity: 1}];
    
    })
  }

  return (<>
    <main className="page-shell">
      <section className="products-section" aria-labelledby="page-title">
        <h1 id="page-title">Desserts</h1>
        <div className="product-grid">
          <ProductCard image_src="./assets/images/image-waffle-desktop.jpg"
                       alt="Waffle with berries"
                       id="waffle"
                       category="Waffle"
                       name="Waffle with Berries"
                       price={6.50}
                       onAddTo={onAddToCart}/>

          <ProductCard image_src="./assets/images/image-creme-brulee-desktop.jpg"
                       alt="Vanilla bean crème brûlée"
                       id="vanilla"
                       category="Crème Brûlée"
                       name="Vanilla Bean Crème Brûlée"
                       price={7.00}
                       onAddTo={onAddToCart}/>
          
          <ProductCard image_src="./assets/images/image-macaron-desktop.jpg"
                       alt="Assorted macarons"
                       id="macaron"
                       category="Macaron"
                       name="Macaron Mix of Five"
                       price={8.00}
                       onAddTo={onAddToCart}/>

          <ProductCard image_src="./assets/images/image-tiramisu-desktop.jpg"
                       alt="Classic tiramisu"
                       id="tiramisu"
                       category="Tiramisu"
                       name="Classic Tiramisu"
                       price={5.50}
                       onAddTo={onAddToCart}/>
          
          <ProductCard image_src="./assets/images/image-baklava-desktop.jpg"
                       alt="Pistachio baklava"
                       id="baklava"
                       category="Baklava"
                       name="Pistachio Baklava"
                       price={4.00}
                       onAddTo={onAddToCart}/>
          
          <ProductCard image_src="./assets/images/image-meringue-desktop.jpg"
                       alt="Lemon meringue pie"
                       id="pie"
                       category="Pie"
                       name="Lemon Meringue Pie"
                       price={5.00}
                       onAddTo={onAddToCart}/>
          
          <ProductCard image_src="./assets/images/image-cake-desktop.jpg"
                       alt="Red velvet cake"
                       id="cake"
                       category="Cake"
                       name="Red Velvet Cake"
                       price={4.50}
                       onAddTo={onAddToCart}/>
          
          <ProductCard image_src="./assets/images/image-brownie-desktop.jpg"
                       alt="Salted caramel brownie"
                       id="brownie"
                       category="Brownie"
                       name="Salted Caramel Brownie"
                       price={5.50}
                       onAddTo={onAddToCart}/>
          
          <ProductCard image_src="./assets/images/image-panna-cotta-desktop.jpg"
                       alt="Vanilla panna cotta"
                       id="cotta"
                       category="Panna Cotta"
                       name="Vanilla Panna Cotta"
                       price={6.50}
                       onAddTo={onAddToCart}/>
        </div>
      </section>
      <CartPanel items={cartItems}/>

    </main>
    <section className="modal-backdrop"
               role="dialog"
               aria-modal="true"
               aria-labelledby="confirmation-title" hidden>
            
            <ConfirmationModel/>
    </section>
    </>
  );
}

export default App;