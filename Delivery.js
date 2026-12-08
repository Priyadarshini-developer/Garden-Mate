
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import 'bootstrap-icons/font/bootstrap-icons.css'
const DELIVERY_EMAIL = "delivery2000@gmail.com"
const DELIVERY_PASSWORD = "Delivery@123"
const Delivery = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isDeliveryLoggedIn") === "true"
  )
  const [showLogin, setShowLogin] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [orders, setOrders] = useState([])
  const [receivedCash, setReceivedCash] = useState({})
  // LOAD ORDERS
  const loadOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || []
    setOrders(savedOrders.filter(order => !order.adminDeleted))
  }
  useEffect(() => {
    loadOrders()
    const handleUpdate = () => loadOrders()
    window.addEventListener("ordersUpdated", handleUpdate)
    window.addEventListener("storage", handleUpdate)
    window.addEventListener("focus", handleUpdate)
    return () => {
      window.removeEventListener("ordersUpdated", handleUpdate)
      window.removeEventListener("storage", handleUpdate)
      window.removeEventListener("focus", handleUpdate)
    }
  }, [])
  // SIGN IN
  const handleSignIn = () => {
    setShowLogin(true)
  }
  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault()
    if (
      email.trim().toUpperCase() === DELIVERY_EMAIL.toUpperCase() &&
      password === DELIVERY_PASSWORD
    ) {
      localStorage.setItem("isDeliveryLoggedIn", "true")
      setIsLoggedIn(true)
      setShowLogin(false)
      toast.success("Delivery Login Successful!")
    } else {
      toast.error("Invalid Email or Password!")
    }
  }
  // DELIVERY LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("isDeliveryLoggedIn")
    setIsLoggedIn(false)
    setEmail("")
    setPassword("")
    setShowPassword(false)
    toast.success("Delivery Logout Successfully!")
  }
  // ASSIGNED ORDERS
  const assignedOrders = orders.filter(
    order => order.deliveryPerson && order.status !== "Cancelled"
  )
  const pendingOrders = assignedOrders.filter(
    order => order.status !== "Delivered"
  )
  const deliveredOrders = assignedOrders.filter(
    order => order.status === "Delivered"
  )
  // COLLECTED AMOUNT
  const collectedAmount = deliveredOrders
    .filter(order => order.paymentStatus === "Paid")
    .reduce(
      (total, order) => total + Number(order.total || 0),
      0
    )
  // CONFIRM PAYMENT & DELIVERY
  const handleDelivered = (orderId) => {
    const allOrders = JSON.parse(localStorage.getItem("orders")) || []
    const order = allOrders.find(
      item =>
        String(item.id || item.orderId) === String(orderId)
    )
    if (!order) {
      toast.error("Order not found!")
      return
    }
    if (order.status === "Delivered") {
      toast.info("This order is already delivered!")
      return
    }
    if (order.status === "Cancelled") {
      toast.error("Cancelled orders cannot be delivered!")
      return
    }
    const isCOD =
      (order.paymentMethod || "Cash on Delivery") === "Cash on Delivery"
    if (isCOD && !receivedCash[orderId]) {
      toast.error("Please confirm that you received the COD cash!")
      return
    }
    const updatedOrders = allOrders.map(item => {
      if (
        String(item.id || item.orderId) === String(orderId)
      ) {
        return {
          ...item,
          status: "Delivered",
          paymentStatus: isCOD
            ? "Paid"
            : item.paymentStatus || "Paid",
          paymentReceived: isCOD
            ? true
            : item.paymentReceived,
          paymentReceivedAt: isCOD
            ? new Date().toISOString()
            : item.paymentReceivedAt,
          deliveredAt: new Date().toISOString()
        }
      }
      return item
    })
    localStorage.setItem("orders", JSON.stringify(updatedOrders))
    setOrders(updatedOrders.filter(item => !item.adminDeleted))
    window.dispatchEvent(new Event("ordersUpdated"))
    toast.success("Order Delivered Successfully!")
  }
  return (
    <>
      <style>{`
        .delivery-page {
          min-height: 100vh;
          background: #f5f7f6;
          padding: 30px 20px;
        }
        .delivery-access-page {
          min-height: 80vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 25px;
          background: #f5fff7;
        }
        .delivery-access-box {
          width: 100%;
          max-width: 410px;
          background: white;
          padding: 35px 30px;
          border-radius: 14px;
          text-align: center;
          box-shadow: 0 5px 25px rgba(0,0,0,0.10);
        }
        .delivery-access-icon {
          font-size: 48px;
          color: #11a941;
          margin-bottom: 15px;
        }
        .delivery-access-box h3 {
          font-weight: 700;
          margin-bottom: 10px;
          color: #222;
        }
        .delivery-access-box p {
          color: #777;
          font-size: 14px;
          margin-bottom: 22px;
        }
        .delivery-signin-btn {
          background: #11a941;
          color: white;
          border: none;
          padding: 11px 22px;
          border-radius: 7px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }
        .delivery-signin-btn:hover {
          background: #07852e;
        }
        .delivery-login-input {
          width: 100%;
          height: 42px;
          font-size: 13px;
          border: 1px solid #ddd;
          border-radius: 6px;
          padding: 8px 11px;
          outline: none;
          margin-bottom: 14px;
        }
        .delivery-login-input:focus {
          border-color: #11a941;
          box-shadow: 0 0 0 2px rgba(17,169,65,0.10);
        }
        .delivery-password-box {
          position: relative;
          width: 100%;
        }
        .delivery-password-box .delivery-login-input {
          padding-right: 40px;
        }
        .delivery-eye-icon {
          position: absolute;
          right: 12px;
          top: 13px;
          font-size: 16px;
          color: #777;
          cursor: pointer;
        }
        .delivery-eye-icon:hover {
          color: #11a941;
        }
        .delivery-dashboard {
          max-width: 1450px;
          margin: auto;
        }
        .delivery-dashboard-title {
          color: #198754;
          font-weight: 700;
          margin-bottom: 5px;
        }
        .delivery-stat-card {
          border: none;
          border-radius: 12px;
          padding: 22px;
          background: white;
          box-shadow: 0 3px 15px rgba(0,0,0,0.06);
          height: 100%;
          transition: 0.3s;
        }
        .delivery-stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 18px rgba(0,0,0,0.10);
        }
        .delivery-stat-icon {
          width: 45px;
          height: 45px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 21px;
        }
        .delivery-stat-card h3 {
          font-weight: 700;
          margin-top: 12px;
          margin-bottom: 0;
        }

        .delivery-section-heading {
          font-size: 21px;
          font-weight: 700;
          color: #222;
        }
        .delivery-order-card {
          border: none;
          border-radius: 12px;
          background: white;
          box-shadow: 0 3px 15px rgba(0,0,0,0.07);
          overflow: hidden;
          height: 100%;
          transition: 0.3s;
        }
        .delivery-order-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 18px rgba(0,0,0,0.11);
        }
        .delivery-order-header {
          background: #198754;
          color: white;
          padding: 16px 20px;
        }
        .delivery-order-body {
          padding: 22px;
        }
        .delivery-order-body p {
          font-size: 14px;
          margin-bottom: 9px;
          overflow-wrap: anywhere;
          color: #555;
        }
        .delivery-section-title {
          color: #198754;
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 13px;
        }
        .delivery-divider {
          border-color: #e5e5e5;
          margin: 18px 0;
        }
        .delivery-empty {
          background: white;
          border-radius: 12px;
          padding: 55px 20px;
          text-align: center;
          box-shadow: 0 3px 15px rgba(0,0,0,0.05);
        }
        .delivery-empty i {
          font-size: 48px;
          color: #adb5bd;
        }
        .delivery-status {
          font-size: 12px;
          padding: 7px 12px;
          border-radius: 20px;
        }
        .delivery-page .btn-danger,
        .delivery-page .btn-danger i {
          color: #fff !important;
        }
      `}</style>
      {/* DELIVERY ACCESS */}
      {!isLoggedIn ? (
        <div className="delivery-access-page">
          <div className="delivery-access-box">
            <i className="bi bi-truck delivery-access-icon"></i>
            {!showLogin ? (
              <>
                <h3>Delivery Access</h3>
                <p>Please sign in as delivery partner to view the delivery dashboard.</p>
                <button className="delivery-signin-btn" onClick={handleSignIn} > <i className="bi bi-box-arrow-in-right"></i> {" "}Go to Sign-in </button>
              </>
            ) : (
              <>
                <h3>Delivery Login</h3>
                <p>Please enter your delivery account details.</p>
                <form onSubmit={handleLogin}>
                  <input type="email" className="delivery-login-input" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  <div className="delivery-password-box">
                    <input type={showPassword ? "text" : "password"} className="delivery-login-input" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} delivery-eye-icon`} onClick={() => setShowPassword(!showPassword)} ></i>
                  </div>
                  <button type="submit" className="delivery-signin-btn w-100" > <i className="bi bi-box-arrow-in-right"></i> {" "}Login </button>
                  <button type="button" className="btn btn-link mt-2 text-secondary" onClick={() => {
                    setShowLogin(false)
                    setShowPassword(false)
                  }}
                  >Back</button>
                </form>
              </>
            )}
          </div>
        </div>
      ) : (
        /* DELIVERY DASHBOARD */
        <div className="delivery-page">
          <div className="delivery-dashboard">
            {/* HEADER */}
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
              <div>
                <h2 className="delivery-dashboard-title"><i className="bi bi-truck"></i> Delivery Dashboard</h2>
                <p className="text-muted mb-0">Manage your assigned orders and payments.</p>
              </div>
              <button className="btn btn-danger px-4" onClick={handleLogout} >
                <i className="bi bi-box-arrow-right"></i> Logout
              </button>
            </div>
            {/* STATISTICS */}
            <div className="row g-3 mb-4">
              <div className="col-6 col-lg-3">
                <div className="delivery-stat-card">
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="text-muted mb-0">Total Orders</p>
                    <div className="delivery-stat-icon bg-primary-subtle text-primary">
                      <i className="bi bi-box-seam"></i>
                    </div>
                  </div>
                  <h3 className="text-primary">{assignedOrders.length}</h3>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="delivery-stat-card">
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="text-muted mb-0">Pending</p>
                    <div className="delivery-stat-icon bg-warning-subtle text-warning">
                      <i className="bi bi-clock-history"></i>
                    </div>
                  </div>
                  <h3 className="text-warning">{pendingOrders.length}</h3>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="delivery-stat-card">
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="text-muted mb-0">Delivered</p>
                    <div className="delivery-stat-icon bg-success-subtle text-success">
                      <i className="bi bi-check-circle"></i>
                    </div>
                  </div>
                  <h3 className="text-success">{deliveredOrders.length}</h3>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="delivery-stat-card">
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="text-muted mb-0">Cash Collected</p>
                    <div className="delivery-stat-icon bg-info-subtle text-info">
                      <i className="bi bi-cash-stack"></i>
                    </div>
                  </div>
                  <h3 className="text-success">₹{collectedAmount}</h3>
                </div>
              </div>
            </div>
            {/* ASSIGNED ORDERS */}
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
              <h4 className="delivery-section-heading mb-0"><i className="bi bi-box-seam text-success"></i>{" "}Assigned Orders</h4>
              <span className="badge bg-success-subtle text-success px-3 py-2">{assignedOrders.length} Orders</span>
            </div>
            {assignedOrders.length === 0 ? (
              <div className="delivery-empty">
                <i className="bi bi-box-seam"></i>
                <h5 className="mt-3 fw-bold">No Orders Assigned Yet</h5>
                <p className="text-muted mb-0">Orders assigned by Admin will appear here.</p>
              </div>
            ) : (
              <div className="row g-4">
                {assignedOrders.map((order, index) => {
                  const orderId = order.id || order.orderId
                  return (
                    <div className="col-12 col-lg-6" key={orderId || index}>
                      <div className="delivery-order-card">
                        {/* ORDER HEADER */}
                        <div className="delivery-order-header d-flex justify-content-between align-items-center flex-wrap gap-2">
                          <h5 className="mb-0 fw-bold"><i className="bi bi-receipt"></i>{" "}Order #{orderId}</h5>
                          <span className={`badge delivery-status ${order.status === "Delivered" ? "bg-light text-success" : "bg-warning text-dark"}`}>{order.status}</span>
                        </div>
                        <div className="delivery-order-body">
                          {/* CUSTOMER DETAILS */}
                          <h6 className="delivery-section-title"><i className="bi bi-person-circle"></i>{" "}Customer Details</h6>
                          <p> <strong>Name:</strong>{" "}  {order.customerName || order.name || "N/A"}</p>
                          <p><strong>Email:</strong>{" "}{order.email || order.customerEmail || "N/A"}</p>
                          <p> <strong>Phone:</strong>{" "} {order.phone || order.customerPhone || "N/A"} </p>
                          <p>  <strong>Address:</strong>{" "}  {order.address || order.deliveryAddress || "N/A"},  {" "}{order.city || ""} - {order.pincode || ""}</p>
                          <hr className="delivery-divider" />
                          {/* DELIVERY PERSON */}
                          <h6 className="delivery-section-title"><i className="bi bi-truck"></i>{" "}Delivery Person</h6>
                          <p><strong>Name:</strong>{" "}{order.deliveryPerson?.name || "N/A"}</p>
                          <p><strong>Phone:</strong>{" "}{order.deliveryPerson?.phone || "N/A"}</p>
                          <p><strong>Vehicle:</strong>{" "}{order.deliveryPerson?.vehicle || "N/A"}</p>
                          <hr className="delivery-divider" />
                          {/* PRODUCTS */}
                          <h6 className="delivery-section-title"><i className="bi bi-bag"></i>{" "}Product Details</h6>
                          {order.products?.map((product, i) => (
                            <div key={i} className="d-flex justify-content-between gap-2 mb-2" >
                              <span className="text-muted">{product.name || product.title} x {product.quantity}</span>
                              <strong>₹{Number(product.price || 0) * Number(product.quantity || 1)}</strong>
                            </div>
                          ))}
                          <hr className="delivery-divider" />
                          {/* PAYMENT DETAILS */}
                          <h6 className="delivery-section-title"><i className="bi bi-credit-card"></i>{" "}Payment Details</h6>
                          <p><strong>Payment Method:</strong>{" "}{order.paymentMethod || "Cash on Delivery"}</p>
                          <p><strong>Total Amount:</strong>{" "}<strong className="text-success">₹{order.total || 0}</strong>
                          </p>
                          <p><strong>Payment Status:</strong>{" "}<span className={order.paymentStatus === "Paid" ? "text-success fw-bold" : "text-danger fw-bold"}>{order.paymentStatus || "Pending"}</span></p>
                          <hr className="delivery-divider" />
                          {/* DELIVERY CONFIRMATION */}
                          {order.status === "Delivered" ? (
                            <div className="alert alert-success mb-0">
                              <i className="bi bi-check-circle-fill"></i>
                              {" "}Order Delivered Successfully!
                              <p className="mb-0 mt-2">Payment Status: Paid</p>
                            </div>
                          ) : (
                            <>
                              {(order.paymentMethod || "Cash on Delivery") === "Cash on Delivery" && (
                                <div className="form-check mb-3">
                                  <input className="form-check-input" type="checkbox" id={`cash-${orderId}`} checked={!!receivedCash[orderId]} onChange={(e) => setReceivedCash(prev => ({ ...prev, [orderId]: e.target.checked }))} />
                                  <label className="form-check-label fw-semibold" htmlFor={`cash-${orderId}`}>I received ₹{order.total || 0} cash from customer.</label>
                                </div>
                              )}
                              <button className="btn btn-success w-100 py-2 fw-semibold" onClick={() => handleDelivered(orderId)} > <i className="bi bi-check-circle"></i> {" "}Confirm Payment & Delivered </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
export default Delivery
