import React, { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import 'bootstrap-icons/font/bootstrap-icons.css'

const Profile = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [myOrders, setMyOrders] = useState([])
  const [currentTime, setCurrentTime] = useState(Date.now())
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [editData, setEditData] = useState({
    name: '',
    phno: ''
  })
  // Load profile and purchase history
  const loadProfileData = useCallback(() => {
    let loggedInUser = null
    try {
      loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser")
      )
    } catch {
      loggedInUser = null
    }
    setUser(loggedInUser)
    if (!loggedInUser) {
      setMyOrders([])
      return
    }
    const allOrders =
      JSON.parse(localStorage.getItem("orders")) || []
    const userOrders = allOrders.filter(order =>
      order.userEmail?.toLowerCase() ===
      loggedInUser.email?.toLowerCase() &&
      !order.userDeleted
    )
    userOrders.sort((a, b) => {
      const dateA = new Date(
        a.createdAt || a.orderDate || a.date
      ).getTime()
      const dateB = new Date(
        b.createdAt || b.orderDate || b.date
      ).getTime()
      if (!Number.isFinite(dateA) || !Number.isFinite(dateB)) {
        return 0
      }
      return dateB - dateA
    })
    setMyOrders(userOrders)
  }, [])
  useEffect(() => {
    loadProfileData()
    const refreshData = () => loadProfileData()
    const updateTime = () => setCurrentTime(Date.now())
    window.addEventListener("storage", refreshData)
    window.addEventListener("focus", refreshData)
    window.addEventListener("ordersUpdated", refreshData)
    const interval = setInterval(updateTime, 30000)
    return () => {
      window.removeEventListener("storage", refreshData)
      window.removeEventListener("focus", refreshData)
      window.removeEventListener("ordersUpdated", refreshData)
      clearInterval(interval)
    }
  }, [loadProfileData])
  // Open Edit Profile
  const handleEditProfile = () => {
    setEditData({
      name: user.name || user.username || '',
      phno: user.phno || user.phone || ''
    })
    setShowEditProfile(true)
  }
  // Save Updated Profile
  const handleSaveProfile = (e) => {
    e.preventDefault()
    const name = editData.name.trim()
    const phno = editData.phno.trim()
    if (!name || !phno) {
      toast.error("Please fill all fields!")
      return
    }
    if (!/^[0-9]{10}$/.test(phno)) {
      toast.error("Enter valid 10 digit phone number!")
      return
    }
    const updatedUser = {
      ...user,
      name,
      phno
    }
    const allUsers =
      JSON.parse(localStorage.getItem("users")) || []
    const updatedUsers = allUsers.map(item =>
      item.email?.toLowerCase() === user.email?.toLowerCase()
        ? {
          ...item,
          name,
          phno
        }
        : item
    )
    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    )
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(updatedUser)
    )
    setUser(updatedUser)
    setShowEditProfile(false)
    toast.success("Profile updated successfully!")
  }
  // Cart
  const handleCart = () => {
    navigate("/cart")
  }
  // Wishlist
  const handleWishlist = () => {
    navigate("/wish")
  }
  // Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser")
    toast.success("Logout Successfully!")
    setTimeout(() => {
      navigate("/login")
    }, 800)
  }
  // Get order time
  const getOrderTime = (order) => {
    const value =
      order.createdAt || order.orderDate || order.date
    if (!value) return null
    const time = new Date(value).getTime()
    return Number.isFinite(time) ? time : null
  }
  // Check cancellation eligibility
  const canCancelOrder = (order) => {
    const restrictedStatuses = [
      "Cancelled",
      "Delivered",
      "Shipped",
      "Out for Delivery"
    ]
    if (restrictedStatuses.includes(order.status)) {
      return false
    }
    const orderTime = getOrderTime(order)
    if (!orderTime) return false
    const oneHour = 60 * 60 * 1000
    return (
      currentTime >= orderTime &&
      currentTime - orderTime <= oneHour
    )
  }
  // Cancel Order
  const handleCancelOrder = (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    )
    if (!confirmCancel) return
    const allOrders =
      JSON.parse(localStorage.getItem("orders") || "[]")
    const targetOrder = allOrders.find(
      order =>
        String(order.id) === String(orderId) &&
        order.userEmail?.toLowerCase() ===
        user.email?.toLowerCase()
    )
    if (!targetOrder) {
      toast.error("Order not found!")
      return
    }
    if (targetOrder.status === "Cancelled") {
      toast.error("This order is already cancelled!")
      return
    }
    if (!canCancelOrder(targetOrder)) {
      toast.error("This order cannot be cancelled!")
      return
    }
    // Get current product stock
    let stockData = {}
    try {
      stockData = JSON.parse(
        localStorage.getItem("productStock") || "{}"
      )
    } catch {
      stockData = {}
    }
    // Restore stock for cancelled order
    targetOrder.products?.forEach(product => {
      const productId = String(product.id)
      const quantity = Number(product.quantity) || 1
      if (stockData[productId] !== undefined) {
        stockData[productId] =
          Number(stockData[productId]) + quantity
      }
    })
    // Save updated stock
    localStorage.setItem(
      "productStock",
      JSON.stringify(stockData)
    )
    // Update order status
    const updatedOrders = allOrders.map(order =>
      String(order.id) === String(orderId) &&
        order.userEmail?.toLowerCase() ===
        user.email?.toLowerCase()
        ? {
          ...order,
          status: "Cancelled",
          cancellationMessage: "Cancelled by Customer",
          cancelledAt: new Date().toISOString(),
          deliveryPerson: null
        }
        : order
    )
    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    )
    // Refresh profile
    loadProfileData()
    // Notify other components
    window.dispatchEvent(new Event("productStockUpdated"))
    window.dispatchEvent(new Event("ordersUpdated"))
    toast.success("Order Cancelled! Product Stock Updated Successfully!")
  }
  // Delete purchase from Profile only
  const handleDeleteOrder = (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this purchase from your profile?"
    )
    if (!confirmDelete) return
    const allOrders =
      JSON.parse(localStorage.getItem("orders")) || []
    const updatedOrders = allOrders.map(order =>
      String(order.id) === String(orderId) &&
        order.userEmail?.toLowerCase() ===
        user.email?.toLowerCase()
        ? { ...order, userDeleted: true }
        : order
    )
    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    )
    setMyOrders(prev =>
      prev.filter(order => String(order.id) !== String(orderId))
    )
    window.dispatchEvent(new Event("ordersUpdated"))
    toast.success("Purchase deleted from your profile!")
  }
  if (!user) {
    return (
      <>
        <div className="profile-login-message">
          <i className="bi bi-person-circle"></i>
          <h3>Please Login</h3>
          <p>Login to view your profile and purchase history.</p>
          <button onClick={() => navigate("/login")}>Go to Login</button>
        </div>
        <style>{`
          .profile-login-message {
            min-height: 70vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            background: #f7f9f6;
          }
          .profile-login-message i {
            font-size: 55px;
            color: #11a941;
          }
          .profile-login-message button {
            background: #11a941;
            color: white;
            border: none;
            padding: 11px 22px;
            border-radius: 5px;
            cursor: pointer;
          }
        `}</style>
      </>
    )
  }

  return (
    <>
      <style>{`

        .profile-page {
          min-height: 100vh;
          background: #f7f9f6;
          padding: 40px 6%;
          font-family: Arial, sans-serif;
        }
        .profile-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }
        .profile-header h2 {
          color: #222;
          margin: 0;
        }
        .profile-header h2 span {
          color: #11a941;
        }
        .profile-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .profile-action-btn {
          border: none;
          background: #11a941;
          color: white;
          padding: 10px 15px;
          border-radius: 5px;
          cursor: pointer;
        }
        .logout-profile-btn {
          background: #dc3545;
        }
        .profile-card {
          background: white;
          border: 1px solid #eee;
          border-radius: 10px;
          padding: 25px;
          margin-bottom: 30px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        }
        .profile-card h3 {
          color: #11a941;
          margin-top: 0;
          margin-bottom: 20px;
        }
        .profile-details {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }
        .profile-detail-item {
          padding: 12px;
          background: #f7f9f6;
          border-radius: 6px;
          color: #444;
        }
        .profile-detail-item strong {
          color: #222;
          margin-right: 5px;
        }
        .edit-profile-btn {
          background: #11a941;
          color: white;
          border: none;
          padding: 9px 15px;
          border-radius: 5px;
          cursor: pointer;
          margin-bottom: 18px;
        }
        .edit-profile-form {
          background: #f7f9f6;
          border: 1px solid #e5e5e5;
          padding: 20px;
          border-radius: 8px;
          margin-top: 20px;
        }
        .edit-profile-form label {
          display: block;
          font-weight: bold;
          margin-bottom: 7px;
          color: #333;
        }
        .edit-profile-form input {
          width: 100%;
          padding: 11px;
          border: 1px solid #ccc;
          border-radius: 5px;
          margin-bottom: 15px;
          box-sizing: border-box;
          outline: none;
        }
        .edit-profile-form input:focus {
          border-color: #11a941;
        }
        .edit-profile-buttons {
          display: flex;
          gap: 10px;
        }
        .save-profile-btn,
        .cancel-edit-btn {
          border: none;
          color: white;
          padding: 10px 16px;
          border-radius: 5px;
          cursor: pointer;
        }
        .save-profile-btn {
          background: #11a941;
        }
        .cancel-edit-btn {
          background: #6c757d;
        }
        .purchase-heading {
          color: #222;
          margin-bottom: 20px;
        }
        .purchase-heading i {
          color: #11a941;
          margin-right: 8px;
        }
        .purchase-card {
          background: white;
          border: 1px solid #e5e5e5;
          border-radius: 10px;
          padding: 22px;
          margin-bottom: 20px;
        }
        .purchase-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          border-bottom: 1px solid #eee;
          padding-bottom: 15px;
          margin-bottom: 15px;
        }
        .purchase-top h4 {
          margin: 0 0 7px;
          color: #11a941;
        }
        .purchase-date {
          color: #777;
          font-size: 13px;
        }
        .order-status {
          display: inline-block;
          background: #eaf8ee;
          color: #168b3a;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: bold;
        }
        .status-cancelled {
          background: #fdeaea;
          color: #dc3545;
        }
        .status-delivered {
          background: #e6f3ff;
          color: #0874c9;
        }
        .purchase-info {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 18px;
        }
        .purchase-info p {
          margin: 0;
          color: #555;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }
        .purchase-products {
          border-top: 1px solid #eee;
          padding-top: 15px;
        }
        .purchase-products h5 {
          margin: 0 0 12px;
          color: #333;
        }
        .purchase-product-item {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 10px 0;
          border-bottom: 1px solid #f0f0f0;
          color: #555;
        }
        .purchase-total {
          text-align: right;
          color: #11a941;
          font-size: 18px;
          font-weight: bold;
          margin-top: 15px;
        }
        .delivery-person-card {
          background: #f0fff4;
          border: 1px solid #ccebd5;
          border-radius: 8px;
          padding: 15px;
          margin-top: 18px;
        }
        .delivery-person-card h5 {
          color: #168b3a;
          margin: 0 0 12px;
        }
        .delivery-person-card p {
          margin: 7px 0;
          color: #444;
          font-size: 14px;
        }
        .waiting-delivery {
          margin-top: 15px;
          padding: 12px;
          background: #fff8e6;
          border-radius: 6px;
          color: #856404;
          font-size: 13px;
        }
        .purchase-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 20px;
        }
        .cancel-order-btn,
        .delete-purchase-btn {
          border: none;
          color: white;
          padding: 9px 14px;
          border-radius: 5px;
          cursor: pointer;
        }
        .cancel-order-btn {
          background: #f0a000;
        }
        .delete-purchase-btn {
          background: #dc3545;
        }
        .disabled-cancel-btn {
          background: #aaa;
          cursor: not-allowed;
        }
        .no-purchases {
          text-align: center;
          background: white;
          padding: 45px 20px;
          border-radius: 10px;
          color: #777;
        }
        .no-purchases i {
          font-size: 45px;
          color: #11a941;
        }
      `}</style>
      <div className="profile-page">
        <div className="profile-header">
          <h2><span>Green Land</span> Profile</h2>
          <div className="profile-actions">
            <button className="profile-action-btn" onClick={handleCart} > <i className="bi bi-cart"></i> Cart </button>
            <button className="profile-action-btn" onClick={handleWishlist} > <i className="bi bi-heart"></i> Wishlist </button>
            <button className="profile-action-btn logout-profile-btn" onClick={handleLogout} > <i className="bi bi-box-arrow-right"></i> Logout </button>
          </div>
        </div>
        <div className="profile-card">
          <h3><i className="bi bi-person-circle"></i> My Account</h3>
          <button className="edit-profile-btn" onClick={handleEditProfile} > <i className="bi bi-pencil-square"></i> Edit Profile </button>
          <div className="profile-details">
            <div className="profile-detail-item">
              <strong>Name:</strong> {user.name || user.username || "N/A"}
            </div>
            <div className="profile-detail-item">
              <strong>Email:</strong> {user.email || "N/A"}
            </div>
            <div className="profile-detail-item">
              <strong>Phone:</strong> {user.phno || user.phone || "N/A"}
            </div>
          </div>
          {showEditProfile && (
            <form className="edit-profile-form" onSubmit={handleSaveProfile} >
              <h4><i className="bi bi-pencil-square"></i> Edit Your Details</h4>
              <label>Name</label>
              <input type="text" placeholder="Enter your name" value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })} required />
              <label>Email</label>
              <input type="email" value={user.email || ""} disabled />
              <label>Phone Number</label>
              <input type="tel" placeholder="Enter 10 digit phone number" value={editData.phno} maxLength="10" onChange={e => setEditData({ ...editData, phno: e.target.value.replace(/\D/g, "") })} required />
              <div className="edit-profile-buttons">
                <button type="submit" className="save-profile-btn" > <i className="bi bi-check-circle"></i> Save Changes </button>
                <button type="button" className="cancel-edit-btn" onClick={() => setShowEditProfile(false)} > Cancel </button>
              </div>
            </form>
          )}
        </div>
        <h3 className="purchase-heading"><i className="bi bi-bag-check"></i> My Purchase History</h3>
        {myOrders.length === 0 ? (
          <div className="no-purchases">
            <i className="bi bi-bag-x"></i>
            <h4>No Purchases Yet</h4>
            <p>Your orders will appear here after you place an order.</p>
            <button className="profile-action-btn" onClick={() => navigate("/")} > Continue Shopping </button>
          </div>
        ) : (
          myOrders.map(order => {
            const status = order.status || "Pending"
            const canCancel = canCancelOrder(order)
            return (
              <div className="purchase-card" key={order.id}>
                <div className="purchase-top">
                  <div>
                    <h4>Order #{order.id}</h4>
                    <div className="purchase-date">
                      <i className="bi bi-calendar"></i> {order.date || "Date unavailable"}
                    </div>
                  </div>
                  <span className={`order-status ${status === "Cancelled"
                    ? "status-cancelled"
                    : status === "Delivered"
                      ? "status-delivered"
                      : ""
                    }`}>
                    {status}
                  </span>
                </div>
                <div className="purchase-info">
                  <p><strong>Customer:</strong> {order.name}</p>
                  <p><strong>Phone:</strong> {order.phone}</p>
                  <p><strong>Address:</strong> {order.address}, {order.city} - {order.pincode}</p>
                  <p><strong>Payment:</strong> {order.payment}</p>
                </div>
                <div className="purchase-products">
                  <h5>Ordered Products</h5>
                  {order.products?.map((product, index) => (
                    <div className="purchase-product-item" key={product.id || index} >
                      <span>
                        {product.title} × {product.quantity || 1}
                      </span>
                      <strong>
                        ₹{Number(product.price) * (product.quantity || 1)}
                      </strong>
                    </div>
                  ))}
                  <div className="purchase-total">
                    Total: ₹{order.total}
                  </div>
                </div>
                {/* Cancellation Message */}
                {status === "Cancelled" && (
                  <div className="waiting-delivery">
                    <strong>
                      <i className="bi bi-x-circle"></i> Cancellation Message:
                    </strong>
                    <br />
                    {order.cancellationMessage || "Order Cancelled"}
                    {order.cancelledAt && (
                      <div>
                        Cancelled on: {new Date(order.cancelledAt).toLocaleString()}
                      </div>
                    )}
                  </div>
                )}
                {/* Delivery Person Details */}
                {status === "Out for Delivery" && (
                  order.deliveryPerson ? (
                    <div className="delivery-person-card">
                      <h5><i className="bi bi-truck"></i> Delivery Person Details</h5>
                      <p><strong>Name:</strong> {order.deliveryPerson.name}</p>
                      <p><strong>Phone:</strong> {order.deliveryPerson.phone}</p>
                      <p><strong>Vehicle:</strong> {order.deliveryPerson.vehicle}</p>
                    </div>
                  ) : (
                    <div className="waiting-delivery">
                      <i className="bi bi-clock"></i>
                      Delivery person details will be available soon.
                    </div>
                  )
                )}
                {/* Order Actions */}
                <div className="purchase-buttons">
                  {status !== "Cancelled" && status !== "Delivered" && (
                    <button className={`cancel-order-btn ${!canCancel ? "disabled-cancel-btn" : "" }`}disabled={!canCancel}onClick={() => handleCancelOrder(order.id)}><i className="bi bi-x-circle"></i>{canCancel ? "Cancel Order" : "Cancellation Unavailable"}</button>
                  )}
                  <button className="delete-purchase-btn" onClick={() => handleDeleteOrder(order.id)} > <i className="bi bi-trash"></i> Delete Purchase </button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </>
  )
}

export default Profile