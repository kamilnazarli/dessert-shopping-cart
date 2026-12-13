import ProductCard from "./ProductCard";
import CartPanel from "./CartPanel";
import ConfirmationModel from "./ConfirmationModel";
import { useState } from "react";

function App() {

  const [cartItems, setCartItems] = useState([])
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [isNewOrderStarted, setIsNewOrderStarted] = useState(false)

  let totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)


  function onAddToCart(product){
    setCartItems((prev) => {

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

    function confirmOrder(){
      setIsConfirmed(true)
    }

    function startNewOrder(){
      setIsNewOrderStarted(true)

      // reset all the variables
      setCartItems([])
      setIsConfirmed(false)
      totalPrice = 0

    }

  return (<>
    <main className="page-shell">
      <section className="products-section" aria-labelledby="page-title">
        <h1 id="page-title">Desserts</h1>
        <div className="product-grid">
          <ProductCard item={{
                            image: {
                              thumbnail: "./assets/images/image-waffle-thumbnail.jpg",
                              desktop: "./assets/images/image-waffle-desktop.jpg",
                            },
                            alt:"Waffle with berries",
                            category:"Waffle",
                            name: "Waffle with Berries",
                            price: 6.50,
                            quantity: 0
                       }}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>

          <ProductCard 
                       item={{
                            image: {
                              thumbnail: "./assets/images/image-creme-brulee-thumbnail.jpg",
                              desktop: "./assets/images/image-creme-brulee-desktop.jpg",
                            },
                            alt: "Vanilla bean crème brûlée",
                            category: "Crème Brûlée",
                            name: "Vanilla Bean Crème Brûlée",
                            price: 7.00,
                            quantity: 0

                       }}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard item={{
                            image: {
                              thumbnail: "./assets/images/image-macaron-thumbnail.jpg",
                              desktop: "./assets/images/image-macaron-desktop.jpg",
                            },
                            alt: "Assorted macarons",
                            category: "Macaron",
                            name: "Macaron Mix of Five",
                            price: 8.00
                       }}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>

          <ProductCard item={{
                            image: {
                              thumbnail: "./assets/images/image-tiramisu-thumbnail.jpg",
                              desktop: "./assets/images/image-tiramisu-desktop.jpg",
                            },
                            alt: "Classic tiramisu",
                            category: "Tiramisu",
                            name: "Classic Tiramisu",
                            price: 5.50
                       }}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard item={{
                            image: {
                              thumbnail: "./assets/images/image-baklava-thumbnail.jpg",
                              desktop: "./assets/images/image-baklava-desktop.jpg",
                            },
                            alt: "Pistachio baklava",
                            category: "Baklava",
                            name: "Pistachio Baklava",
                            price: 4.00
                       }}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard item={{
                            image: {
                              thumbnail: "./assets/images/image-meringue-thumbnail.jpg",
                              desktop: "./assets/images/image-meringue-desktop.jpg",
                            },
                            alt: "Lemon meringue pie",
                            category: "Pie",
                            name: "Lemon Meringue Pie",
                            price: 5.00
                       }}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard item={{
                            image: {
                              thumbnail: "./assets/images/image-cake-thumbnail.jpg",
                              desktop: "./assets/images/image-cake-desktop.jpg",
                            },
                            alt: "Red velvet cake",
                            category: "Cake",
                            name: "Red Velvet Cake",
                            price: 4.50
                       }}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard item={{
                            image: {
                              thumbnail: "./assets/images/image-brownie-thumbnail.jpg",
                              desktop: "./assets/images/image-brownie-desktop.jpg",
                            },
                            alt: "Salted caramel brownie",
                            category: "Brownie",
                            name: "Salted Caramel Brownie",
                            price: 5.50
                       }}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
          
          <ProductCard item={{
                            image: {
                              thumbnail: "./assets/images/image-panna-cotta-thumbnail.jpg",
                              desktop: "./assets/images/image-panna-cotta-desktop.jpg",
                            },
                            alt: "Vanilla panna cotta",
                            category: "Panna Cotta",
                            name: "Vanilla Panna Cotta",
                            price: 6.50
                       }}
                       cartItems={cartItems}
                       onAddTo={onAddToCart}
                       increaseQuantity={increaseQuantity}
                       decreaseQuantity={decreaseQuantity}/>
        </div>
      </section>

      <CartPanel items={cartItems} totalPrice={totalPrice} 
                 removeItem={removeItem} confirmOrder={confirmOrder}/>
    </main>

    
    {isConfirmed && (
      <section className="modal-backdrop"
               role="dialog"
               aria-modal="true"
               aria-labelledby="confirmation-title">
            
            <ConfirmationModel totalPrice={totalPrice} startNewOrder={startNewOrder} items={cartItems}/>
      </section>)
    }
    </>
  );
}

export default App;