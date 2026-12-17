import { products } from "../components/products-list";
import Product from "./Product";

function Products() {
  return (
    <div>
      <h1 className="text-4xl text-orange-700">List of Products</h1>
      <div className="flex flex-wrap ">
        {products.map((productObj) => (
          <div className="w-1/4 p-3" key={productObj.id}>
            <Product product={productObj} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
