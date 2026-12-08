
import React, { useState, useContext, useEffect } from 'react'
import { CartContext } from "./Provider/CartProvider"
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import 'bootstrap-icons/font/bootstrap-icons.css'

const Checkout = () => {
  const { clearCart } = useContext(CartContext)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Chennai',
    pincode: ''
  })
  const [checkoutProducts, setCheckoutProducts] = useState([])
  // Load Buy Now Products
  useEffect(() => {
    const loggedInUser = JSON.parse(
      localStorage.getItem("loggedInUser")
    )
    if (!loggedInUser) {
      navigate("/login")
      return
    }
    const buyNowData = JSON.parse(
      localStorage.getItem(`buyNow_${loggedInUser.email}`)
    )
    if (!buyNowData) {
      setCheckoutProducts([])
      return
    }
    const products = Array.isArray(buyNowData)
      ? buyNowData
      : [{ ...buyNowData, quantity: 1 }]
    setCheckoutProducts(products)
  }, [navigate])
  // Calculate Total
  const subtotal = checkoutProducts.reduce(
    (sum, item) =>
      sum + Number(item.price) * (item.quantity || 1),
    0
  )
  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  // Place Order
  const handleOrder = (e) => {
    e.preventDefault()
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.pincode.trim()
    ) {
      toast.error("Please fill all the details")
      return
    }
    // Current Login User
    const loggedInUser = JSON.parse(
      localStorage.getItem("loggedInUser")
    )
    if (!loggedInUser) {
      toast.error("Please login first!")
      navigate("/login")
      return
    }
    // Get Buy Now Products
    const buyNowData = JSON.parse(
      localStorage.getItem(`buyNow_${loggedInUser.email}`)
    )
    if (!buyNowData) {
      toast.error("No products selected!")
      return
    }
    const products = Array.isArray(buyNowData)
      ? buyNowData
      : [{ ...buyNowData, quantity: 1 }]
    if (products.length === 0) {
      toast.error("No products selected!")
      return
    }
    // Read Current Stock
    let stockData = {}
    try {
      stockData = JSON.parse(
        localStorage.getItem("productStock") || "{}"
      )
    } catch {
      toast.error("Unable to read product stock!")
      return
    }
    // Calculate Required Quantity
    const requiredQuantities = {}
    for (const item of products) {
      const quantity = Number(item.quantity || 1)
      if (!Number.isInteger(quantity) || quantity <= 0) {
        toast.error("Invalid product quantity!")
        return
      }
      const productId = String(item.id)
      requiredQuantities[productId] =
        (requiredQuantities[productId] || 0) + quantity
    }
    // Check Stock Availability
    for (const productId in requiredQuantities) {
      const required = requiredQuantities[productId]
      const currentStock = stockData[productId]
      if (
        currentStock !== undefined &&
        (
          !Number.isFinite(Number(currentStock)) ||
          Number(currentStock) < required
        )
      ) {
        toast.error(
          `Insufficient Stock! Product ID: ${productId}`
        )
        return
      }
    }
    // Calculate Total
    const total = products.reduce(
      (sum, item) =>
        sum + Number(item.price) * (item.quantity || 1),
      0
    )
    // Create New Order
    const newOrder = {
      id: Date.now(),
      createdAt: Date.now(),
      userEmail: loggedInUser.email,
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      city: "Chennai",
      pincode: formData.pincode,
      products: products.map(item => ({
        id: item.id,
        title: item.title,
        price: Number(item.price),
        Image: item.Image,
        quantity: item.quantity || 1
      })),
      payment: "Cash on Delivery",
      total: total,
      date: new Date().toLocaleDateString(),
      status: "Pending"
    }
    // Save Order
    const allOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    )
    allOrders.push(newOrder)
    localStorage.setItem(
      "orders",
      JSON.stringify(allOrders)
    )
    // Reduce Product Stock
    const updatedStock = { ...stockData }
    for (const productId in requiredQuantities) {
      if (
        Object.prototype.hasOwnProperty.call(
          stockData,
          productId
        )
      ) {
        updatedStock[productId] =
          Number(stockData[productId]) -
          requiredQuantities[productId]
      }
    }
    localStorage.setItem(
      "productStock",
      JSON.stringify(updatedStock)
    )
    // Notify Product and Admin Pages
    window.dispatchEvent(
      new Event("productStockUpdated")
    )
    // Clear Buy Now Data
    localStorage.removeItem(
      `buyNow_${loggedInUser.email}`
    )
    localStorage.removeItem(
      `buyNowTotal_${loggedInUser.email}`
    )
    // Clear Cart
    clearCart()
    toast.success("Order placed successfully!")
    navigate("/profile")
  }
  return (
    <>
      <style>{`
        .checkout-page {
          background-color: #f7f9f6;
          min-height: 100vh;
          padding: 50px 8%;
          font-family: Arial, sans-serif;
        }
        .checkout-heading {
          text-align: center;
          margin-bottom: 40px;
        }
        .checkout-heading .small-title {
          color: #777;
          font-size: 13px;
          letter-spacing: 2px;
          font-weight: 600;
        }
        .checkout-heading h2 {
          font-size: 35px;
          color: #222;
          margin: 10px 0;
        }
        .checkout-heading h2 span {
          color: #11a941;
        }
        .checkout-subtitle {
          color: #777;
          font-size: 15px;
        }
        .checkout-container {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 30px;
          align-items: start;
        }
        .delivery-section {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          border: 1px solid #eee;
        }
        .delivery-section h3 {
          margin-bottom: 25px;
          color: #333;
        }
        .checkout-input {
          display: flex;
          flex-direction: column;
          margin-bottom: 20px;
          width: 100%;
        }
        .checkout-input label {
          margin-bottom: 8px;
          font-size: 14px;
          font-weight: bold;
          color: #333;
        }
        .checkout-input input,
        .checkout-input textarea {
          padding: 12px;
          border: 1px solid #ccc;
          border-radius: 5px;
          font-size: 14px;
          outline: none;
        }
        .checkout-input textarea {
          height: 90px;
          resize: none;
        }
        .checkout-input input:focus,
        .checkout-input textarea:focus {
          border-color: #11a941;
        }
        .checkout-input input:read-only {
          background-color: #f1f1f1;
          cursor: not-allowed;
        }
        .address-row {
          display: flex;
          gap: 20px;
        }
        .payment-section {
          margin-top: 30px;
        }
        .payment-section h3 {
          margin-bottom: 15px;
        }
        .cod-box {
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid #11a941;
          border-radius: 7px;
          padding: 14px;
          background-color: #f6fff8;
        }
        .cod-box .cash-icon {
          font-size: 25px;
          color: #11a941;
        }
        .cod-box h4 {
          margin: 0;
          font-size: 16px;
          color: #333;
        }
        .cod-box p {
          margin: 4px 0 0;
          font-size: 13px;
          color: #777;
        }
        .place-order-btn {
          width: 100%;
          border: none;
          background-color: #11a941;
          color: white;
          padding: 13px;
          margin-top: 20px;
          border-radius: 5px;
          font-size: 16px;
          cursor: pointer;
        }
        .place-order-btn:hover {
          background-color: #0d8b35;
        }
        .place-order-btn:disabled {
          cursor: not-allowed;
        }
        .place-order-btn i {
          margin-right: 7px;
        }
        .order-summary {
          background-color: white;
          padding: 25px;
          border-radius: 10px;
          border: 1px solid #eee;
        }
        .order-summary h3 {
          margin-bottom: 25px;
        }
        .product-summary {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid #eee;
        }
        .product-summary img {
          width: 65px;
          height: 65px;
          object-fit: cover;
          border-radius: 6px;
        }
        .product-summary-details {
          flex: 1;
        }
        .product-summary-details h5 {
          font-size: 15px;
          margin: 0 0 8px;
          color: #333;
        }
        .product-summary-details p {
          margin: 4px 0;
          color: #777;
          font-size: 13px;
        }
        .product-summary-details .product-subtotal {
          color: #11a941;
          font-weight: bold;
        }
        .summary-line {
          display: flex;
          justify-content: space-between;
          margin-bottom: 18px;
          color: #555;
        }
        .free {
          color: #11a941;
          font-weight: bold;
        }
        .order-summary hr {
          border: none;
          border-top: 1px solid #ddd;
          margin: 20px 0;
        }
        .summary-total {
          display: flex;
          justify-content: space-between;
          font-size: 20px;
          font-weight: bold;
        }
        .summary-total span:last-child {
          color: #11a941;
        }
        .secure-text {
          text-align: center;
          color: #777;
          font-size: 13px;
          margin-top: 25px;
        }
        .secure-text i {
          color: #11a941;
          margin-right: 5px;
        }
        .empty-checkout {
          text-align: center;
          padding: 30px 10px;
          color: #777;
        }
        .empty-checkout button {
          background: #11a941;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          cursor: pointer;
      }
      `}</style>
      <div className="checkout-page">
        <div className="checkout-heading">
          <p className="small-title">COMPLETE YOUR ORDER</p>
          <h2>Secure <span>Checkout</span></h2>
          <p className="checkout-subtitle">Enter your delivery details to place your order.</p>
        </div>
        <div className="checkout-container">
          <div className="delivery-section">
            <h3>Delivery Details</h3>
            <form onSubmit={handleOrder}>
              <div className="checkout-input">
                <label>Full Name</label>
                <input type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="checkout-input">
                <label>Phone Number</label>
                <input type="tel" name="phone" placeholder="Enter your phone number" value={formData.phone} onChange={handleChange} required />
              </div>
              <div className="checkout-input">
                <label>Address</label>
                <textarea name="address" placeholder="Enter your delivery address" value={formData.address} onChange={handleChange} required />
              </div>
              <div className="address-row">
                <div className="checkout-input">
                  <label>City</label>
                  <input type="text" name="city" value="Chennai" readOnly />
                </div>
                <div className="checkout-input">
                  <label>Pincode</label>
                  <input type="text" name="pincode" placeholder="Enter pincode" value={formData.pincode} onChange={handleChange} required />
                </div>
              </div>
              <div className="payment-section">
                <h3>Payment Method</h3>
                <div className="cod-box">
                  <i className="bi bi-cash-stack cash-icon"></i>
                  <div>
                    <h4>Cash on Delivery</h4>
                    <p>Pay when your order is delivered</p>
                  </div>
                </div>
              </div>
              <button type="submit" className="place-order-btn" disabled={checkoutProducts.length === 0} style={{ opacity: checkoutProducts.length === 0 ? 0.6 : 1 }} ><i className="bi bi-lock-fill"></i>Place Order</button>
            </form>
          </div>
          <div className="order-summary">
            <h3>Order Summary</h3>
            {checkoutProducts.length === 0 ? (
              <div className="empty-checkout">
                <p>No products selected!</p>
                <button onClick={() => navigate("/product")}>Continue Shopping</button>
              </div>
            ) : (
              <>
                {checkoutProducts.map((item, index) => (
                  <div className="product-summary" key={item.id || index} >
                    <img src={item.Image} alt={item.title} />
                    <div className="product-summary-details">
                      <h5>{item.title}</h5>
                      <p>Quantity: {item.quantity || 1}</p>
                      <p>Price: ₹{Number(item.price)}</p>
                      <p className="product-subtotal">Subtotal: ₹{Number(item.price) * (item.quantity || 1)}</p>
                    </div>
                  </div>
                ))}
                <div className="summary-line">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="summary-line">
                  <span>Delivery</span>
                  <span className="free">FREE</span>
                </div>
                <hr />
                <div className="summary-total">
                  <span>Total</span>
                  <span>₹{subtotal}</span>
                </div>
                <p className="secure-text"><i className="bi bi-lock-fill"></i>Secure and safe checkout</p>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
export default Checkout
