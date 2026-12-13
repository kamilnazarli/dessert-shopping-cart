import ProductCard from "./ProductCard";
import CartPanel from "./CartPanel";
import ConfirmationModel from "./ConfirmationModel";
import { useState } from "react";

function App() {

  const [cartItems, setCartItems] = useState([])
  const [quantity, setQuantity] = useState(0)

  function onAddToCart(product){
    setCartItems((prev) => {
      // const existing = prev.find((item) => item.name === product.name);
      // if (existing){
      //   return prev.map((item) =>
      //     item.name === product.name ? {...item, quantity: item.quantity + 1} : item
      //   )
      // }
      return [...prev, {...product, quantity: 1}];
    
    })

  }

  function removeItem(itemToRemove){
        setCartItems((prev) => {
          return prev.filter(item => item.name != itemToRemove.name)
        })
                                    
    }

    function increaseQuantity(product){
      setCartItems((prev) => {
          return prev.map((item) => 
            item.name === product.name ? {...item, quantity: item.quantity + 1} : item)
      })
    }



    function decreaseQuantity(product) {
      setCartItems((prev) => {

        const existing = prev.find(item => item.name === product.name);

        if (!existing) return prev;

        if(existing.quantity <= 1){
          return prev.filter(item => item.name !== product.name)
        }

        return prev.map((item) => 
            item.name === product.name ? {...item, quantity: item.quantity - 1} : item)

    })
}

  return (<>
    <main className="page-shell">
      <section className="products-section" aria-labelledby="page-title">
        <h1 id="page-title">Desserts</h1>
        <div className="product-grid">
          <ProductCard image_src="./assets/images/image-waffle-desktop.jpg"
                       alt="Waffle with berries"
                       category="Waffle"
                       item={{
                            name: "Waffle with Berries",
                            price: 6.50,
                            quantity: 0
                       }}
                       cartItems={cartItems}
                      //  name="Waffle with Berries"
                      //  price={6.50}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>

          <ProductCard image_src="./assets/images/image-creme-brulee-desktop.jpg"
                       alt="Vanilla bean crème brûlée"
                       category="Crème Brûlée"
                       item={{
                            name: "Vanilla Bean Crème Brûlée",
                            price: 7.00,
                            quantity: 0

                       }}
                      //  name="Vanilla Bean Crème Brûlée"
                      //  price={7.00}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard image_src="./assets/images/image-macaron-desktop.jpg"
                       alt="Assorted macarons"
                       category="Macaron"
                       item={{
                            name: "Macaron Mix of Five",
                            price: 8.00
                       }}
                      //  name="Macaron Mix of Five"
                      //  price={8.00}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>

          <ProductCard image_src="./assets/images/image-tiramisu-desktop.jpg"
                       alt="Classic tiramisu"
                       category="Tiramisu"
                       item={{
                            name: "Classic Tiramisu",
                            price: 5.50
                       }}
                      //  name="Classic Tiramisu"
                      //  price={5.50}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard image_src="./assets/images/image-baklava-desktop.jpg"
                       alt="Pistachio baklava"
                       category="Baklava"
                       item={{
                            name: "Pistachio Baklava",
                            price: 4.00
                       }}
                      //  name="Pistachio Baklava"
                      //  price={4.00}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard image_src="./assets/images/image-meringue-desktop.jpg"
                       alt="Lemon meringue pie"
                       category="Pie"
                       item={{
                            name: "Lemon Meringue Pie",
                            price: 5.00
                       }}
                      //  name="Lemon Meringue Pie"
                      //  price={5.00}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard image_src="./assets/images/image-cake-desktop.jpg"
                       alt="Red velvet cake"
                       category="Cake"
                       item={{
                            name: "Red Velvet Cake",
                            price: 4.50
                       }}
                      //  name="Red Velvet Cake"
                      //  price={4.50}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard image_src="./assets/images/image-brownie-desktop.jpg"
                       alt="Salted caramel brownie"
                       category="Brownie"
                       item={{
                            name: "Salted Caramel Brownie",
                            price: 5.50
                       }}
                      //  name="Salted Caramel Brownie"
                      //  price={5.50}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard image_src="./assets/images/image-panna-cotta-desktop.jpg"
                       alt="Vanilla panna cotta"
                       category="Panna Cotta"
                       item={{
                            name: "Vanilla Panna Cotta",
                            price: 6.50
                       }}
                      //  name="Vanilla Panna Cotta"
                      //  price={6.50}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
        </div>
      </section>
      <CartPanel items={cartItems} removeItem={removeItem}/>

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