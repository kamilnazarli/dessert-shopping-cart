import ProductCard from "./ProductCard";
import CartPanel from "./CartPanel";
import ConfirmationModel from "./ConfirmationModel";
import { useState } from "react";
import products from "../data.json";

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
          return prev.filter(item => item.id !== itemToRemove.id)
        })
                                    
    }

    function increaseQuantity(product){
      setCartItems((prev) => {
          return prev.map((item) => 
            item.id === product.id ? {...item, quantity: item.quantity + 1} : item)
      })
    }



    function decreaseQuantity(product) {
      setCartItems((prev) => {

        const existing = prev.find(item => item.id === product.id);

        if (!existing) return prev;

        if(existing.quantity <= 1){
          return prev.filter(item => item.id !== product.id)
        }

        return prev.map((item) => 
            item.id === product.id ? {...item, quantity: item.quantity - 1} : item)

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
          {products.map((product) => (
            <ProductCard
              key={product.id}
              item={product}
              cartItems={cartItems}
              onAddTo={onAddToCart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
            />
          ))}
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