import ProductCard from "./ProductCard";

function App() {
  return (
    <main class="page-shell">
      <section className="products-section" aria-labelledby="page-title">
        <h1 id="page-title">Desserts</h1>
        <div className="product-grid">
          <ProductCard image_src="./assets/images/image-waffle-desktop.jpg"
                       alt="Waffle with berries"
                       category="Waffle"
                       name="Waffle with Berries"
                       price={6.50}/>

          <ProductCard image_src="./assets/images/image-creme-brulee-desktop.jpg"
                       alt="Vanilla bean crème brûlée"
                       category="Crème Brûlée"
                       name="Vanilla Bean Crème Brûlée"
                       price={7.00}/>
          
          <ProductCard image_src="./assets/images/image-macaron-desktop.jpg"
                       alt="Assorted macarons"
                       category="Macaron"
                       name="Macaron Mix of Five"
                       price={8.00}/>

          <ProductCard image_src="./assets/images/image-tiramisu-desktop.jpg"
                       alt="Classic tiramisu"
                       category="Tiramisu"
                       name="Classic Tiramisu"
                       price={5.50}/>
          
          <ProductCard image_src="./assets/images/image-baklava-desktop.jpg"
                       alt="Pistachio baklava"
                       category="Baklava"
                       name="Pistachio Baklava"
                       price={4.00}/>
          
          <ProductCard image_src="./assets/images/image-meringue-desktop.jpg"
                       alt="Lemon meringue pie"
                       category="Pie"
                       name="Lemon Meringue Pie"
                       price={5.00}/>
          
          <ProductCard image_src="./assets/images/image-cake-desktop.jpg"
                       alt="Red velvet cake"
                       category="Cake"
                       name="Red Velvet Cake"
                       price={4.50}/>
          
          <ProductCard image_src="./assets/images/image-brownie-desktop.jpg"
                       alt="Salted caramel brownie"
                       category="Brownie"
                       name="Salted Caramel Brownie"
                       price={5.50}/>
          
          <ProductCard image_src="./assets/images/image-panna-cotta-desktop.jpg"
                       alt="Vanilla panna cotta"
                       category="Panna Cotta"
                       name="Vanilla Panna Cotta"
                       price={6.50}/>
        </div>

      </section>
    </main>
  );
}

export default App;