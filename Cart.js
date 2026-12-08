import React, { useContext, useEffect, useState } from "react"
import { CartContext } from "./Provider/CartProvider"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
const Cart = () => {
  const navigate = useNavigate()
  const {
    cartItems,
    removeFromCart,
    updateCart,
  } = useContext(CartContext)
  const [stockData, setStockData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("productStock") || "{}")
    } catch {
      return {}
    }
  })
  //current user
  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
  )
  const userEmail = loggedInUser?.email
  //load current user cart
  useEffect(() => {
    if (!userEmail) {
      return
    }
    const savedCart =
      JSON.parse(
        localStorage.getItem(`cart_${userEmail}`)
      ) || []
    updateCart(savedCart)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userEmail])
  useEffect(() => {
    const loadStock = () => {
      try {
        const savedStock = JSON.parse(
          localStorage.getItem("productStock") || "{}"
        )
        setStockData(savedStock)
      } catch {
        setStockData({})
      }
    }
    loadStock()
    window.addEventListener("productStockUpdated", loadStock)
    window.addEventListener("storage", loadStock)
    window.addEventListener("focus", loadStock)
    return () => {
      window.removeEventListener("productStockUpdated", loadStock)
      window.removeEventListener("storage", loadStock)
      window.removeEventListener("focus", loadStock)
    }
  }, [])
  // INCREASE QUANTITY
  const increaseQty = (id) => {
    const item = cartItems.find(product => product.id === id)
    if (!item) return
    const currentStock = stockData[id]
    if (
      currentStock !== undefined &&
      (item.quantity || 1) >= Number(currentStock)
    ) {
      toast.warning("Maximum Available Stock Reached!")
      return
    }
    const updatedCart = cartItems.map(item =>
      item.id === id
        ? {
          ...item,
          quantity: (item.quantity || 1) + 1
        }
        : item
    )
    updateCart(updatedCart)
  }
  // DECREASE QUANTITY
  const decreaseQty = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id &&
        (item.quantity || 1) > 1
        ? {
          ...item,
          quantity: (item.quantity || 1) - 1
        }
        : item
    )
    updateCart(updatedCart)
  }
  //REMOVE

  const handleRemove = (id) => {
    removeFromCart(id)
    toast.info("Product removed from Cart!")
  }
  //TOTAL AMOUNT
  const grandTotal = cartItems.reduce(
    (total, item) =>
      total +
      (Number(item.price) || 0) *
      (item.quantity || 1),
    0
  )
  //TOTAL QUANTITY
  const totalItems = cartItems.reduce(
    (total, item) =>
      total + (item.quantity || 1),
    0
  )
  //BUY NOW
  const handleBuyNow = () => {
    if (!loggedInUser) {
      toast.error("Please login to Buy Now!")
      navigate("/login")
      return
    }
    if (cartItems.length === 0) {
      toast.error("Your Cart is Empty!")
      return
    }
    localStorage.setItem(
      `buyNow_${userEmail}`,
      JSON.stringify(cartItems)
    )
    localStorage.setItem(
      `buyNowTotal_${userEmail}`,
      JSON.stringify(grandTotal)
    )
    const latestStock = JSON.parse(
      localStorage.getItem("productStock") || "{}"
    )
    //STOCK COUNT MANAGING
    for (const item of cartItems) {
      const availableStock = latestStock[item.id]
      const requiredQty = item.quantity || 1
      if (
        availableStock !== undefined &&
        Number(availableStock) < requiredQty
        
      ) {
        toast.error(`${item.title} - Insufficient Stock!`)
        return
      }
      if (
        availableStock !== undefined &&
        Number(availableStock) <= 0
      ) {
        toast.error(`${item.title} - Out of Stock!`)
        return
      }
    }
    navigate("/checkout")
  }
  return (
    <>
      <style>{`
        .cart-page {
          min-height: 75vh;
          padding: 40px 0;
          background-color: #f8f9f5;
        }
        .cart-title {
          color: #222;
          font-weight: 600;
        }
        .cart-title span {
          color: #11a941;
        }
        .cart-card {
          min-height: 500px;
          width: 350px;
          max-width: 100%;
          margin: 30px auto;
          padding: 15px;
          display: flex;
          flex-direction: column;
          align-items: center;
          background-color: white;
          border: 1px solid #ddd;
          border-radius: 12px;
          box-shadow:   0 4px 12px rgba(0,0,0,0.10);
          transition: 0.3s;
        }
        .cart-card:hover {
          transform: translateY(-5px);
        }
        .cart-card img {
          width: 100%;
          height: 240px;
          object-fit: contain;
          margin-top: 10px;
        }
        .cart-card h5 {
          color: #222;
          margin-top: 5px;
        }
        .cart-card p {
          color: gray;
          font-size: 14px;
        }
        .product-price {
          color: #11a941;
          font-weight: 600;
        }
        .cart-bottom {
          width: 100%;
          margin-top: auto;
          padding: 15px 10px 5px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .quantity-box {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .quantity-btn {
          width: 35px;
          height: 35px;
          border: none;
          border-radius: 5px;
          background-color: #11a941;
          color: white;
          font-size: 20px;
          cursor: pointer;
        }
        .quantity-btn:hover {
          background-color: #0d8b35;
        }
        .quantity-number {
          min-width: 20px;
          text-align: center;
          font-size: 17px;
          font-weight: 600;
        }
        .delete-btn {
          width: 40px;
          height: 40px;
          border: none;
          border-radius: 6px;
          background-color: #ffe5e5;
          color: #dc3545;
          font-size: 18px;
          cursor: pointer;
        }
        .delete-btn:hover {
          background-color: #dc3545;
          color: white;
        }
        .cart-total-box {
          width: 90%;
          max-width: 900px;
          margin: 40px auto 20px;
          padding: 25px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: white;
          border: 1px solid #ddd;
          border-radius: 12px;
          box-shadow:
            0 4px 12px rgba(0,0,0,0.10);
        }
        .total-left p {
          margin: 0 0 5px;
          color: gray;
        }
        .total-left h3 {
          margin: 0;
          color: #11a941;
          font-weight: 700;
        }
        .total-items {
          margin-top: 6px !important;
          font-size: 13px;
        }
        .cart-buy-btn {
          padding: 12px 35px;
          border: none;
          border-radius: 6px;
          background-color: #11a941;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }
        .cart-buy-btn:hover {
          background-color: #0d8b35;
        }
        .empty-cart {
          width: 450px;
          max-width: 90%;
          margin: 60px auto;
          padding: 40px 20px;
          background-color: white;
          text-align: center;
          border-radius: 12px;
          box-shadow:
            0 4px 12px rgba(0,0,0,0.08);
        }
        .empty-cart p {
          color: gray;
          margin-bottom: 20px;
        }
        .continue-btn {
          padding: 10px 25px;
          border: none;
          border-radius: 6px;
          background-color: #11a941;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }
        .cart-login-page {
          min-height: 75vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: #e6fbed;
        }
        .cart-login-box {
          width: 430px;
          max-width: 90%;
          padding: 45px 30px;
          background-color: white;
          text-align: center;
          border-radius: 15px;
          box-shadow:0 5px 20px rgba(0,0,0,0.1);
        }
        .cart-login-box p {
          color: gray;
          margin-bottom: 25px;
        }
        .cart-login-box button {
          padding: 10px 30px;
          border: none;
          border-radius: 6px;
          background-color: #11a941;
          color: white;
          font-weight: 600;
        }
      `}</style>
      {!loggedInUser ? (
        /*WITHOUT USER */
        <section className="cart-login-page">
          <div className="cart-login-box">
            <h2>🌿Welcome to Green Land</h2>
            <p>Please login to view your Cart</p>
            <button onClick={() => navigate("/login")}>Sign-in</button>
          </div>
        </section>
      ) : (
        /* LOGIN */
        <section className="cart-page">
          <div className="container">
            <h2 className="text-center mb-5 cart-title">My <span>Cart</span></h2>
            {cartItems.length === 0 ? (
              /* Empty */
              <div className="empty-cart">
                <h4>Your Cart is Empty</h4>
                <p>Add your favourite products to your cart.</p>
                <button className="continue-btn" onClick={() => navigate("/product")}>Continue Shopping</button>
              </div>
            ) : (
              <>
                {/* Products */}
                <div className="row">
                  {cartItems.map((item) => (
                    <div className="col-12 col-md-6 col-lg-4" key={item.id} >
                      <div className="cart-card">
                        <img src={item.Image} alt={item.title} />
                        <h5 className="text-center">{item.title}</h5>
                        <h6 className="text-center">{item.subtitle}</h6>
                        <p className="text-center">{item.description}</p>
                        <h6 className="product-price">Price: ₹{item.price}</h6>
                        {stockData[item.id] !== undefined && (
                          <p style={{ color: Number(stockData[item.id]) <= 0 ? "red" : "green", fontWeight: "bold" }} >{Number(stockData[item.id]) <= 0? "Out of Stock": `Available Stock: ${stockData[item.id]}`}</p>
                        )}
                        <p>Subtotal: {Number(item.price) * (item.quantity || 1)}</p>
                        <div className="cart-bottom">
                          <div className="quantity-box">
                            <button className="quantity-btn" onClick={() => decreaseQty(item.id)}>-</button>
                            <span className="quantity-number">{item.quantity || 1}</span>
                            <button className="quantity-btn" disabled={ stockData[item.id] !== undefined && ( Number(stockData[item.id]) <= 0 || (item.quantity || 1) >= Number(stockData[item.id]) ) }onClick={() => increaseQty(item.id)}style={{opacity:stockData[item.id] !== undefined &&(Number(stockData[item.id]) <= 0 ||(item.quantity || 1) >= Number(stockData[item.id]))? 0.5: 1  }}>+</button>                          
                            </div>
                          <button className="delete-btn" onClick={() => handleRemove(item.id)}><i className="bi bi-trash"></i></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-total-box">
                  <div className="total-left">
                    <p>Cart Total</p>
                    <h3>₹{grandTotal}</h3>
                    <p className="total-items">{totalItems} items in your cart</p>
                  </div>
                  <button className="cart-buy-btn" onClick={handleBuyNow} > Buy Now </button>
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </>
  )
}
export default Cart