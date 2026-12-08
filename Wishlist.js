import React, { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { CartContext } from "./Provider/CartProvider"

const Wishlist = () => {

  const [wishlist, setWishlist] = useState([])
  const [stockData, setStockData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("productStock") || "{}")
    } catch {
      return {}
    }
  })
  const navigate = useNavigate()
  // CART CONTEXT
  const {
    addToCart,
    cartItems
  } = useContext(CartContext)
  // CURRENT LOGGED-IN USER
  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
  )
  const userEmail = loggedInUser?.email
  // GET CURRENT USER WISHLIST
  useEffect(() => {
    //does not in user
    if (!userEmail) {
      setWishlist([])
      return
    }
    //user login email
    const savedWishlist = JSON.parse(
      localStorage.getItem(
        `wishlist_${userEmail}`
      )
    ) || []
    setWishlist(savedWishlist)
  }, [userEmail])
  // GET AND UPDATE PRODUCT STOCK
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
  // REMOVE FROM WISHLIST
  const removeWishlist = (id) => {
    if (!userEmail) {
      toast.error(
        "Please login to use Wishlist!"
      )
      setTimeout(() => {

        navigate("/login")
      }, 1000)
      return
    }
    const updatedWishlist = wishlist.filter(
      (item) => item.id !== id
    )
    setWishlist(updatedWishlist)
    localStorage.setItem(
      `wishlist_${userEmail}`,
      JSON.stringify(updatedWishlist)
    )
    toast.info(
      "Removed from Wishlist!"
    )
  }
  // ADD TO CART
  const handleAddToCart = (item) => {
    if (!loggedInUser) {
      toast.error(
        "Please login to Add to Cart!"
      )
      setTimeout(() => {
        navigate("/login")

      }, 1000)
      return
    }
    // Check product already in cart
    const alreadyInCart = cartItems.some(
      (product) => product.id === item.id
    )
    const currentStock = stockData[item.id]

    if (currentStock !== undefined && Number(currentStock) <= 0) {
      toast.error("Out of Stock!")
      return
    }
    // Don't add same product again
    if (alreadyInCart) {
      toast.info(
        "Already Added This Product!"
      )
      return
    }
    // Add product first time only
    addToCart(item)
    toast.success(
      "Successfully Added to Cart! "
    )

  }
  // BUY NOW
  const handleBuyNow = (item) => {
    if (!loggedInUser) {
      toast.error(
        "Please login to Buy Now!"
      )
      setTimeout(() => {
        navigate("/login")
      }, 1000)
      return
    }
    const currentStock = stockData[item.id]

    if (currentStock !== undefined && Number(currentStock) <= 0) {
      toast.error("Out of Stock!")
      return
    }
    // Save selected product
    localStorage.setItem(
      `buyNow_${userEmail}`,
      JSON.stringify([
        {
          ...item,
          quantity: 1
        }
      ])
    )
    // Save total
    localStorage.setItem(
      `buyNowTotal_${userEmail}`,
      JSON.stringify(
        Number(item.price)
      )
    )
    // Go to checkout
    navigate("/checkout")
  }

  return (
    <>
      <style>{`
        .wishlist-page {
          min-height: 75vh;
          padding: 40px 0;
          background-color: #f8f9f5;
        }
        .wishlist-title {
          color: #222;
          font-weight: 600;
        }
        .wishlist-title span {
          color: #11a941;
        }
        .wishlist-card {
          min-height: 520px;
          position: relative;
          background-color: white;
          border: 1px solid #ddd;
          border-radius: 12px;
          padding: 15px;
          text-align: center;
          display: flex;
          flex-direction: column;
          box-shadow:0 4px 12px rgba(0,0,0,0.10);
          transition: 0.3s;
        }
        .wishlist-card:hover {
          transform: translateY(-5px);
          box-shadow:0 6px 18px rgba(0,0,0,0.15);
        }
        .wishlist-card img {
          width: 100%;
          height: 240px;
          object-fit: contain;
        }
        .wishlist-card h5 {
          color: #222;
          margin-top: 10px;
        }
        .wishlist-card h6 {
          color: #333;
        }
        .wishlist-card p {
          color: gray;
          font-size: 14px;
        }
        .wishlist-heart {
          position: absolute;
          top: 15px;
          right: 15px;
          font-size: 27px;
          color: #dc3545;
          cursor: pointer;
          z-index: 10;
          transition: 0.2s;
        }
        .wishlist-heart:hover {
          transform: scale(1.2);
        }
        .wishlist-buttons {
          width: 100%;
          margin-top: auto;
          padding-top: 15px;
          display: flex;
          justify-content: center;
          gap: 10px;
        }
        .wishlist-btn {
          flex: 1;
          padding: 10px 12px;
          border: none;
          border-radius: 6px;
          background-color: #11a941;
          color: white;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }
        .wishlist-btn:hover {
          background-color: #0d8b35;
          transform: translateY(-2px);
        }
        .wishlist-buy-btn {
          background-color: #222;
        }
        .wishlist-buy-btn:hover {
          background-color: #000;
        }
        .empty-wishlist {
          width: 450px;
          max-width: 90%;
          margin: 60px auto;
          padding: 40px 25px;
          background-color: white;
          text-align: center;
          border-radius: 12px;
          box-shadow:
            0 4px 12px rgba(0,0,0,0.08);
        }
        .empty-wishlist h4 {
          color: #333;
          margin-bottom: 10px;
        }
        .empty-wishlist p {
          color: gray;
          margin-bottom: 20px;
        }
        .shop-btn {
          padding: 10px 25px;
          border: none;
          border-radius: 6px;
          background-color: #11a941;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }
        .shop-btn:hover {
          background-color: #0d8b35;
        }        
        .wishlist-login-page {
          min-height: 75vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px;
          background-color: #e6fbed;
        }
        .wishlist-login-box {
          width: 430px;
          max-width: 100%;
          background-color: white;
          padding: 45px 30px;
          text-align: center;
          border-radius: 15px;
          border: 1px solid #c8efd4;
          box-shadow:0 5px 20px rgba(0,0,0,0.1);
        }
        .wishlist-login-box h2 {
          color: #222;
          margin-bottom: 12px;
        }
        .wishlist-login-box p {
          color: gray;
          margin-bottom: 25px;
        }
        .wishlist-login-box button {
          padding: 10px 30px;
          border: none;
          border-radius: 6px;
          background-color: #11a941;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }
        .wishlist-login-box button:hover {
          background-color: #0d8b35;
          transform: translateY(-2px);
        }
      `}</style>
      {/* USER NOT LOGGED IN */}
      {!loggedInUser ? (
        <section className="wishlist-login-page">
          <div className="wishlist-login-box">
            <h2>🌿 Welcome to Green Land</h2>
            <p>Please login to view your Wishlist</p>
            <button onClick={() => navigate("/login")} > Sign-in </button>
          </div>
        </section>
      ) : (
        /* USER LOGGED IN */
        <section className="wishlist-page">
          <div className="container">
            {/* TITLE */}
            <h2 className="text-center mb-5 wishlist-title">My <span>Wishlist</span></h2>
            {/* EMPTY WISHLIST */}
            {wishlist.length === 0 ? (
              <div className="empty-wishlist">
                <h4>Your Wishlist is Empty</h4>
                <p>Add your favourite products to your wishlist</p>
                <button className="shop-btn" onClick={() => navigate("/product")}>Continue Shopping</button>
              </div>
            ) : (
              /* WISHLIST PRODUCTS */
              <div className="row">
                {wishlist.map((item) => (
                  <div className="col-12 col-md-6 col-lg-4 mb-4" key={item.id} >
                    <div className="wishlist-card">
                      {/* HEART / REMOVE */}
                      <i className="bi bi-heart-fill wishlist-heart" onClick={() => removeWishlist(item.id)} > </i>
                      {/* PRODUCT IMAGE */}
                      <img src={item.Image} alt={item.title} />
                      {/* PRODUCT NAME */}
                      <h5>{item.title}</h5>
                      {/* CATEGORY */}
                      <h6>{item.subtitle}</h6>
                      {/* DESCRIPTION */}
                      <p>{item.description}</p>
                      {/* PRICE */}
                      <h6>Price: ₹{item.price}</h6>
                      {stockData[item.id] !== undefined && (
                        <p style={{ color: Number(stockData[item.id]) <= 0 ? "red" : "green", fontWeight: "bold", marginTop: "8px"}}>{Number(stockData[item.id]) <= 0? "Out of Stock": `Available Stock: ${stockData[item.id]}`}</p>
                      )}
                      {/* ADD TO CART + BUY NOW */}
                      <div className="wishlist-buttons">
                        <button className="wishlist-btn" disabled={ stockData[item.id] !== undefined && Number(stockData[item.id]) <= 0 } onClick={() => handleAddToCart(item)} style={{ opacity: stockData[item.id] !== undefined && Number(stockData[item.id]) <= 0 ? 0.5 : 1}}>Add To Cart</button>
                        <button className="wishlist-btn wishlist-buy-btn" disabled={ stockData[item.id] !== undefined && Number(stockData[item.id]) <= 0 }onClick={() => handleBuyNow(item)}style={{opacity:stockData[item.id] !== undefined &&Number(stockData[item.id]) <= 0 ? 0.5 : 1}}>Buy Now</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}
export default Wishlist