import { useCart } from "../Hooks/CartData";
function Card({ product }) {
  const type = "product";
  const { cartObj, dispatch } = useCart();
  function nav() {}
  return (
    // <Link to={"/productDetail/" + id}>
    <div
      className="d-flex flex-column border border-2 p-3 rounded-5 shadow"
      style={{ width: "300px", height: "450px" }}
    >
      <img src={product.image} alt="" className="h-75" />

      <div className="d-flex flex-column">
        <span>{product.title}</span>
        <span>&#8377; {product.price} </span>
        <span>Quantity {product.quantity}</span>

        <div className="d-flex w-100 justify-content-around">
          <button
            onClick={nav}
            className="btn btn-primary w-50"
            to={"/checkout"}
          >
            Buy Now
          </button>
          {type === "product" ? (
            <button
              className="btn btn-outline-primary"
              onClick={() => {
                dispatch({ type: "ADD_TO_CART", payload: product });
              }}
            >
              <span className="bi bi-cart"></span>
            </button>
          ) : (
            <button
              className="btn btn-outline-danger"
              onClick={() => {
                dispatch({ type: "REMOVE_FROM_CART", payload: product.id });
              }}
            >
              <span className="bi bi-trash "></span>
            </button>
          )}
        </div>
      </div>
    </div>
    // </Link>
  );
}

export default Card;
