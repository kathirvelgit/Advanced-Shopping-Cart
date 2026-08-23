import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addQuantity } from "../Slices/ProductStatusSlice";

export const CardForCart = ({ product }) => {
  const productStatus = useSelector(
    (state) => state.productStatus[product.id] || false,
  );
  const productQuantity = useSelector(
    (state) => state.productStatus.productQuantity[product.id] || 1,
  );

  const dispatch = useDispatch();

  const [updatedValue, setUpdatedValue] = useState(1);

  const inputRef = useRef(null);

  //function to handle select options
  const handleChange = (e) => {
    const productAddedCount = Number(e.target.value);
    const productId = product.id;
    dispatch(addQuantity({ productAddedCount, productId }));

    setUpdatedValue(Number(e.target.value));
  };

  //function to handle update button
  const handleUpdate = () => {
    const productAddedCount = Number(inputRef.current.value);
    const productId = product.id;
    dispatch(addQuantity({ productAddedCount, productId }));

    setUpdatedValue(productAddedCount);

    inputRef.current.value = "";
  };

  return (
    <div className="cart-product">
      <div className="cart-image">
        <img
          src={product.image}
          alt={product.title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/images/shirt.jpg";
          }}
        />
      </div>
      <div className="cart-product-details">
        <div className="cart-product-info">
          <h5 className="custom-title">{product.title}</h5>
          <p className="instock">In stock</p>
          {productQuantity >= 10 ? (
            <div className="update-box">
              {productStatus && (
                <input
                  type="text"
                  placeholder={
                    product.quantity > product.rating.count
                      ? "1"
                      : product.quantity
                  }
                  className="update-input"
                  ref={inputRef}
                />
              )}
              <button
                className="update-btn"
                onClick={handleUpdate}
              >
                Update
              </button>
            </div>
          ) : (
            <select
              value={20}
              name=""
              id=""
              onChange={handleChange}
            >
              <option>
                {"quantity" in product ? product.quantity : productQuantity}
              </option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10+</option>
            </select>
          )}
        </div>
        <div className="cart-product-price">
          <h5 className="price">${product.price}</h5>
          {updatedValue <= product.rating.count ? (
            <h5 className="price">
              <div className="discount-title">Total:</div>$
              {"quantity" in product
                ? (product.price * product.quantity).toFixed(2)
                : (product.price * productQuantity).toFixed(2)}
            </h5>
          ) : (
            <p className="alert">
              This seller has only {product.rating.count} Quantity
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
