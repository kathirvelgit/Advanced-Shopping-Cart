import { useDispatch, useSelector } from "react-redux";
import {
  addProducts,
  removeProducts,
  toggle,
} from "../Slices/ProductStatusSlice";

//Card Component
const Card = ({ product }) => {
  //Function to update button and cart status
  const productStatus = useSelector(
    (state) => state.productStatus[product.id] || false,
  );

  const dispatch = useDispatch();

  const addProduct = () => {
    dispatch(toggle(product.id));
    if (!productStatus) {
      dispatch(addProducts(product));
    } else {
      dispatch(removeProducts(product.id));
    }
  };

  return (
    <div className="card col-12 col-md-4">
      <div className="card-content">
        <img
          className="product-img"
          src={product.image}
          alt={product.title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/images/shirt.jpg";
          }}
        />
        <h6 className="mt-3 product-title text-center">{product.title}</h6>
        <p>${product.price}</p>
        <button
          onClick={addProduct}
          className={`cart-action${productStatus ? " remove" : ""}`}
        >
          {productStatus ? "Remove from cart" : "Add to cart"}
        </button>
      </div>
    </div>
  );
};

export default Card;
