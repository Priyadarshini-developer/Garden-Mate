
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import 'bootstrap-icons/font/bootstrap-icons.css'

const ADMIN_EMAIL = "admingarden2000@gmail.com"
const ADMIN_PASSWORD = "Admin@123"

const defaultDeliveryPeople = [
  { id: "D001", name: "Prakash", phone: "9876543210", vehicle: "TN 01 AB 1234" },
  { id: "D002", name: "Vignesh", phone: "9876543211", vehicle: "TN 02 CD 5678" },
  { id: "D003", name: "Dinesh", phone: "9876543212", vehicle: "TN 03 EF 9012" },
  { id: "D004", name: "Santhosh", phone: "9876543213", vehicle: "TN 04 GH 3456" }
]

const categories = [
  { label: "All Products", value: "all" },
  { label: "Indoor Plants", value: "Indoorplant" },
  { label: "Outdoor Plants", value: "Outdoorplant" },
  { label: "Flowering Plants", value: "Flowerplant" },
  { label: "Plant Pots", value: "Pots" },
  { label: "Plant Tools", value: "Garden Tools" }
]

const Admin = () => {
  const [orders, setOrders] = useState([])
  // PRODUCT STOCK MANAGEMENT
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("productCatalog")) || []
    } catch {
      return []
    }
  })
  const [stockData, setStockData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("productStock")) || {}
    } catch {
      return {}
    }
  })
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [stockInputs, setStockInputs] = useState({})
  // ADD PRODUCT
  const [showProductForm, setShowProductForm] = useState(false)
  const [newProduct, setNewProduct] = useState({
    title: "",
    subtitle: "Indoorplant",
    description: "",
    price: "",
    Image: "",
    stock: ""
  })
  // ADMIN LOGIN
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isAdmin") === "true"
  )
  const [showLogin, setShowLogin] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  // DELIVERY MANAGEMENT
  const [deliveryPeople, setDeliveryPeople] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("deliveryPeople"))
      return Array.isArray(saved) ? saved : defaultDeliveryPeople
    } catch {
      return defaultDeliveryPeople
    }
  })
  const [showDeliveryForm, setShowDeliveryForm] = useState(false)
  const [newDeliveryPerson, setNewDeliveryPerson] = useState({
    name: "",
    phone: "",
    vehicle: ""
  })
  const [selectedDeliveryPeople, setSelectedDeliveryPeople] = useState({})
  // LOAD ORDERS
  const loadOrders = () => {
    let allOrders = []
    try {
      allOrders = JSON.parse(localStorage.getItem("orders")) || []
    } catch {
      allOrders = []
    }
    setOrders(allOrders.filter(order => !order.adminDeleted))
  }
  // LOAD PRODUCTS AND STOCK
  const loadProducts = () => {
    try {
      const savedProducts = JSON.parse(
        localStorage.getItem("productCatalog") || "[]"
      )
      const savedStock = JSON.parse(
        localStorage.getItem("productStock") || "{}"
      )
      setProducts(Array.isArray(savedProducts) ? savedProducts : [])
      setStockData(savedStock || {})
    } catch {
      setProducts([])
      setStockData({})
    }
  }
  // LOAD DATA
  useEffect(() => {
    loadOrders()
    loadProducts()
    let savedPeople = []
    try {
      savedPeople = JSON.parse(localStorage.getItem("deliveryPeople")) || []
    } catch {
      savedPeople = []
    }
    if (!localStorage.getItem("deliveryPeople")) {
      savedPeople = defaultDeliveryPeople
      localStorage.setItem(
        "deliveryPeople",
        JSON.stringify(savedPeople)
      )
    }
    setDeliveryPeople(savedPeople)
    const refreshOrders = () => loadOrders()
    const refreshProducts = () => loadProducts()
    window.addEventListener("ordersUpdated", refreshOrders)
    window.addEventListener("storage", refreshOrders)
    window.addEventListener("focus", refreshOrders)
    window.addEventListener("productStockUpdated", refreshProducts)
    window.addEventListener("productCatalogUpdated", refreshProducts)
    window.addEventListener("storage", refreshProducts)
    return () => {
      window.removeEventListener("ordersUpdated", refreshOrders)
      window.removeEventListener("storage", refreshOrders)
      window.removeEventListener("focus", refreshOrders)
      window.removeEventListener("productStockUpdated", refreshProducts)
      window.removeEventListener("productCatalogUpdated", refreshProducts)
      window.removeEventListener("storage", refreshProducts)
    }
  }, [])
  // UPDATE PRODUCT STOCK
  const handleUpdateStock = (productId) => {
    const quantity = stockInputs[productId] ?? stockData[productId] ?? 0
    const stock = Number(quantity)
    if (
      quantity === "" ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      toast.error("Enter valid stock quantity!")
      return
    }
    const updatedStock = {
      ...stockData,
      [productId]: stock
    }
    setStockData(updatedStock)
    localStorage.setItem(
      "productStock",
      JSON.stringify(updatedStock)
    )
    window.dispatchEvent(new Event("productStockUpdated"))
    toast.success("Stock Updated Successfully!")
    setStockInputs(prev => ({
      ...prev,
      [productId]: String(stock)
    }))
  }
  // HANDLE PRODUCT INPUT
  const handleProductChange = (e) => {
    const { name, value } = e.target
    setNewProduct(prev => ({
      ...prev,
      [name]: value
    }))
  }
  // HANDLE PRODUCT IMAGE
  const handleProductImage = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image!")
      return
    }
    // Limit image size to 2 MB for localStorage
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size should be below 2 MB!")
      e.target.value = ""
      return
    }
    const reader = new FileReader()
    reader.onloadend = () => {
      setNewProduct(prev => ({
        ...prev,
        Image: reader.result
      }))
    }
    reader.readAsDataURL(file)
  }
  // ADD NEW PRODUCT
  const handleAddProduct = (e) => {
    e.preventDefault()
    const title = newProduct.title.trim()
    const description = newProduct.description.trim()
    const price = Number(newProduct.price)
    const stock = Number(newProduct.stock)
    if (
      !title ||
      !description ||
      !newProduct.Image ||
      newProduct.price === "" ||
      newProduct.stock === ""
    ) {
      toast.error("Please fill all product details!")
      return
    }
    if (!Number.isFinite(price) || price <= 0) {
      toast.error("Enter a valid product price!")
      return
    }
    if (!Number.isInteger(stock) || stock < 0) {
      toast.error("Enter a valid stock quantity!")
      return
    }
    let existingProducts = []
    try {
      existingProducts = JSON.parse(
        localStorage.getItem("productCatalog") || "[]"
      )
      if (!Array.isArray(existingProducts)) {
        existingProducts = []
      }
    } catch {
      existingProducts = []
    }
    const newId = `ADMIN_${Date.now()}`
    const newItem = {
      id: newId,
      title,
      subtitle: newProduct.subtitle,
      description,
      price,
      Image: newProduct.Image
    }
    const updatedProducts = [
      ...existingProducts,
      newItem
    ]
    let existingStock = {}
    try {
      existingStock = JSON.parse(
        localStorage.getItem("productStock") || "{}"
      ) || {}
    } catch {
      existingStock = {}
    }
    const updatedStock = {
      ...existingStock,
      [newId]: stock
    }
    try {
      localStorage.setItem(
        "productCatalog",
        JSON.stringify(updatedProducts)
      )
      localStorage.setItem(
        "productStock",
        JSON.stringify(updatedStock)
      )
    } catch {
      toast.error("Unable to save product. Try a smaller image!")
      return
    }
    setProducts(updatedProducts)
    setStockData(updatedStock)
    window.dispatchEvent(new Event("productCatalogUpdated"))
    window.dispatchEvent(new Event("productStockUpdated"))
    setNewProduct({
      title: "",
      subtitle: "Indoorplant",
      description: "",
      price: "",
      Image: "",
      stock: ""
    })
    setShowProductForm(false)
    toast.success("Product Added Successfully!")
  }
  // DELETE PRODUCT FROM STOCK MANAGEMENT
  const handleDeleteProduct = (productId) => {
    const product = products.find(
      item => String(item.id) === String(productId)
    )
    if (!product) {
      toast.error("Product not found!")
      return
    }
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${product.title}?`
    )
    if (!confirmDelete) return
    let deletedIds = []
    try {
      deletedIds = JSON.parse(
        localStorage.getItem("deletedProductIds") || "[]"
      )
    } catch {
      deletedIds = []
    }
    if (!deletedIds.includes(String(productId))) {
      deletedIds.push(String(productId))
    }
    const updatedProducts = products.filter(
      item => String(item.id) !== String(productId)
    )
    const updatedStock = { ...stockData }
    delete updatedStock[productId]
    const updatedInputs = { ...stockInputs }
    delete updatedInputs[productId]
    localStorage.setItem(
      "deletedProductIds",
      JSON.stringify(deletedIds)
    )
    localStorage.setItem(
      "productCatalog",
      JSON.stringify(updatedProducts)
    )
    localStorage.setItem(
      "productStock",
      JSON.stringify(updatedStock)
    )
    setProducts(updatedProducts)
    setStockData(updatedStock)
    setStockInputs(updatedInputs)
    window.dispatchEvent(new Event("productCatalogUpdated"))
    window.dispatchEvent(new Event("productStockUpdated"))
    toast.success("Product Deleted Successfully!")
  }
  // ADMIN LOGIN
  const handleLogin = (e) => {
    e.preventDefault()
    if (
      email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      password === ADMIN_PASSWORD
    ) {
      localStorage.setItem("isAdmin", "true")
      setIsLoggedIn(true)
      setShowLogin(false)
      setEmail("")
      setPassword("")
      setShowPassword(false)
      loadOrders()
      loadProducts()
      toast.success("Admin Login Successful!")
    } else {
      toast.error("Invalid Email or Password!")
    }
  }
  // ADMIN LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("isAdmin")
    setIsLoggedIn(false)
    setEmail("")
    setPassword("")
    setShowPassword(false)
    setShowLogin(false)
    toast.success("Admin Logout Successfully!")
  }
  // UPDATE ORDER STATUS
  const handleStatusChange = (orderId, newStatus) => {
    let allOrders = []
    try {
      allOrders = JSON.parse(localStorage.getItem("orders")) || []
    } catch {
      allOrders = []
    }
    const currentOrder = allOrders.find(order =>
      String(order.id || order.orderId) === String(orderId)
    )
    if (!currentOrder) {
      toast.error("Order not found!")
      return
    }
    if (currentOrder.status === "Delivered") {
      toast.error("Delivered order cannot be changed!")
      return
    }
    if (newStatus === "Delivered") {
      toast.error("Only Delivery Boy can confirm delivery!")
      return
    }
    if (currentOrder.status === "Cancelled") {
      toast.error("Cancelled order cannot be changed!")
      return
    }
    const updatedOrders = allOrders.map(order => {
      if (
        String(order.id || order.orderId) === String(orderId)
      ) {
        if (newStatus === "Cancelled") {
          return {
            ...order,
            status: "Cancelled",
            deliveryPerson: null,
            cancellationMessage:
              order.cancellationMessage || "Cancelled by Admin",
            cancelledAt:
              order.cancelledAt || new Date().toISOString()
          }
        }
        return {
          ...order,
          status: newStatus,
          cancellationMessage: "",
          cancelledAt: null
        }
      }
      return order
    })
    localStorage.setItem("orders", JSON.stringify(updatedOrders))
    setOrders(updatedOrders.filter(order => !order.adminDeleted))
    window.dispatchEvent(new Event("ordersUpdated"))
    toast.success(
      newStatus === "Cancelled"
        ? "Order cancelled successfully!"
        : `Order status updated to ${newStatus}`
    )
  }
  // ADD DELIVERY PERSON
  const handleAddDeliveryPerson = (e) => {
    e.preventDefault()
    const name = newDeliveryPerson.name.trim()
    const phone = newDeliveryPerson.phone.trim()
    const vehicle = newDeliveryPerson.vehicle.trim().toUpperCase()
    if (!name || !phone || !vehicle) {
      toast.error("Please fill all delivery person details!")
      return
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      toast.error("Enter valid 10 digit phone number!")
      return
    }
    if (deliveryPeople.some(person => person.phone === phone)) {
      toast.error("This phone number already exists!")
      return
    }
    const newPerson = {
      id: `D${Date.now()}`,
      name,
      phone,
      vehicle
    }
    const updatedPeople = [...deliveryPeople, newPerson]
    setDeliveryPeople(updatedPeople)
    localStorage.setItem(
      "deliveryPeople",
      JSON.stringify(updatedPeople)
    )
    setNewDeliveryPerson({
      name: "",
      phone: "",
      vehicle: ""
    })
    setShowDeliveryForm(false)
    toast.success("Delivery person added successfully!")
  }
  // DELETE DELIVERY PERSON
  const handleDeleteDeliveryPerson = (personId) => {
    const person = deliveryPeople.find(
      item => item.id === personId
    )
    if (!person) return
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${person.name}?`
    )
    if (!confirmDelete) return
    const updatedPeople = deliveryPeople.filter(
      item => item.id !== personId
    )
    setDeliveryPeople(updatedPeople)
    localStorage.setItem(
      "deliveryPeople",
      JSON.stringify(updatedPeople)
    )
    setSelectedDeliveryPeople(prev => {
      const updated = { ...prev }
      Object.keys(updated).forEach(orderId => {
        if (updated[orderId] === personId) {
          delete updated[orderId]
        }
      })
      return updated
    })
    let allOrders = []
    try {
      allOrders = JSON.parse(localStorage.getItem("orders")) || []
    } catch {
      allOrders = []
    }
    const updatedOrders = allOrders.map(order =>
      order.deliveryPerson?.id === personId
        ? { ...order, deliveryPerson: null }
        : order
    )
    localStorage.setItem("orders", JSON.stringify(updatedOrders))
    setOrders(updatedOrders.filter(order => !order.adminDeleted))
    window.dispatchEvent(new Event("ordersUpdated"))
    toast.success("Delivery person deleted successfully!")
  }
  // SELECT DELIVERY PERSON
  const handleDeliveryPersonChange = (orderId, personId) => {
    setSelectedDeliveryPeople(prev => ({
      ...prev,
      [orderId]: personId
    }))
  }
  // ASSIGN DELIVERY PERSON
  const handleAssignDeliveryPerson = (orderId) => {
    const selectedPersonId = selectedDeliveryPeople[orderId]
    if (!selectedPersonId) {
      toast.error("Please select a delivery person!")
      return
    }
    const selectedPerson = deliveryPeople.find(
      person => person.id === selectedPersonId
    )
    if (!selectedPerson) {
      toast.error("Delivery person not found!")
      return
    }
    let allOrders = []
    try {
      allOrders = JSON.parse(localStorage.getItem("orders")) || []
    } catch {
      allOrders = []
    }
    const updatedOrders = allOrders.map(order => {
      if (
        String(order.id || order.orderId) === String(orderId) &&
        order.status !== "Cancelled" &&
        order.status !== "Delivered"
      ) {
        return {
          ...order,
          deliveryPerson: selectedPerson
        }
      }
      return order
    })
    localStorage.setItem("orders", JSON.stringify(updatedOrders))
    setOrders(updatedOrders.filter(order => !order.adminDeleted))
    window.dispatchEvent(new Event("ordersUpdated"))
    toast.success(`${selectedPerson.name} assigned successfully!`)
  }
  // DELETE ORDER FROM ADMIN ONLY
  const handleDeleteOrder = (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this order from Admin?"
    )
    if (!confirmDelete) return
    let allOrders = []
    try {
      allOrders = JSON.parse(localStorage.getItem("orders")) || []
    } catch {
      allOrders = []
    }
    const updatedOrders = allOrders.map(order =>
      String(order.id || order.orderId) === String(orderId)
        ? { ...order, adminDeleted: true }
        : order
    )
    localStorage.setItem("orders", JSON.stringify(updatedOrders))
    setOrders(updatedOrders.filter(order => !order.adminDeleted))
    window.dispatchEvent(new Event("ordersUpdated"))
    toast.success("Order removed from Admin!")
  }
  // LOGIN PAGE
  if (!isLoggedIn) {
    return (
      <>
        <style>{`
          .admin-access-page {
            min-height: 80vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 25px;
            background: #f5fff7;
          }
          .admin-access-box {
            width: 100%;
            max-width: 410px;
            background: white;
            padding: 35px 30px;
            border-radius: 14px;
            text-align: center;
            box-shadow: 0 5px 25px rgba(0,0,0,0.10);
          }
          .delete-product-btn {
            background: #dc3545;
            color: white;
            border: none;
            padding: 8px 12px;
            border-radius: 5px;
            cursor: pointer;
            white-space: nowrap;
          }          
          .delete-product-btn:hover {
            background: #bb2d3b;
          }
          .admin-access-icon {
            font-size: 48px;
            color: #11a941;
            margin-bottom: 15px;
          }
          .admin-access-box h3 {
            font-weight: 700;
            margin-bottom: 10px;
            color: #222;
          }
          .admin-access-box p {
            color: #777;
            font-size: 14px;
            margin-bottom: 22px;
          }
          .admin-signin-btn {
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
          .admin-signin-btn:hover {
            background: #07852e;
          }
          .admin-login-input {
            width: 100%;
            height: 38px;
            font-size: 13px;
            border: 1px solid #ddd;
            border-radius: 6px;
            padding: 8px 11px;
            outline: none;
            margin-bottom: 14px;
          }
          .admin-login-input:focus {
            border-color: #11a941;
            box-shadow: 0 0 0 2px rgba(17,169,65,0.10);
          }
          .admin-password-box {
            position: relative;
            width: 100%;
          }
          .admin-password-box .admin-login-input {
            padding-right: 40px;
          }
          .admin-eye-icon {
            position: absolute;
            right: 12px;
            top: 11px;
            font-size: 16px;
            color: #777;
            cursor: pointer;
          }
          .admin-eye-icon:hover {
            color: #11a941;
          }
        `}</style>
        <div className="admin-access-page">
          <div className="admin-access-box">
            <i className="bi bi-shield-lock admin-access-icon"></i>
            {!showLogin ? (
              <>
                <h3>Admin Access</h3>
                <p>Please sign in as admin to view the admin dashboard.</p>
                <button className="admin-signin-btn" onClick={() => setShowLogin(true)} > <i className="bi bi-box-arrow-in-right"></i> {" "}Go to Sign-in </button>
              </>
            ) : (
              <>
                <h3>Admin Login</h3>
                <p>Please enter your admin account details.</p>
                <form onSubmit={handleLogin}>
                  <input type="email" className="admin-login-input" placeholder="Enter Email" value={email} onChange={e => setEmail(e.target.value)} required />
                  <div className="admin-password-box">
                    <input type={showPassword ? "text" : "password"} className="admin-login-input" placeholder="Enter Password" value={password} onChange={e => setPassword(e.target.value)} required />
                    <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} admin-eye-icon`} onClick={() => setShowPassword(!showPassword)} ></i>
                  </div>
                  <button type="submit" className="admin-signin-btn w-100" > <i className="bi bi-box-arrow-in-right"></i> {" "}Login </button>
                  <button
                    type="button"
                    className="btn btn-link mt-2 text-secondary"
                    onClick={() => {
                      setShowLogin(false)
                      setShowPassword(false)
                    }}
                  >
                    Back
                    </button>
                </form>
              </>
            )}
          </div>
        </div>
      </>
    )
  }
  const filteredProducts = products.filter(product =>
    selectedCategory === "all" ||
    product.subtitle === selectedCategory
  )
  return (
    <>
      <style>{`
        .admin-page {
          min-height: 100vh;
          background: #f7f9f6;
          padding: 40px 6%;
          font-family: Arial, sans-serif;
        }
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        .admin-header h2 {
          margin: 0;
          color: #222;
        }
        .admin-header h2 span {
          color: #11a941;
        }
        .logout-btn,
        .add-delivery-btn,
        .save-delivery-btn,
        .assign-btn,
        .add-product-btn {
          border: none;
          background: #11a941;
          color: white;
          padding: 10px 15px;
          border-radius: 5px;
          cursor: pointer;
        }
        .total-orders-card {
          background: white;
          border: 1px solid #eee;
          border-radius: 10px;
          padding: 20px 25px;
          margin-bottom: 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .total-orders-card h4 {
          margin: 0 0 8px;
          color: #555;
          font-size: 16px;
        }
        .total-orders-card h2 {
          margin: 0;
          font-size: 30px;
          color: #11a941;
        }
        .total-orders-icon {
          font-size: 35px;
          color: #11a941;
        }
        .orders-box,
        .product-management {
          background: white;
          padding: 25px;
          border-radius: 10px;
          border: 1px solid #eee;
          margin-bottom: 25px;
        }
        .orders-box {
          overflow-x: auto;
        }
        .orders-box h3 {
          margin-bottom: 25px;
          color: #333;
        }
        .orders-box h3 i,
        .delivery-management-header h4 i,
        .product-management-header h3 i {
          color: #11a941;
          margin-right: 7px;
        }
        .order-table {
          width: 100%;
          border-collapse: collapse;
        }
        .order-table th {
          background: #11a941;
          color: white;
          padding: 12px;
          text-align: left;
          font-size: 14px;
          white-space: nowrap;
        }
        .order-table td {
          padding: 12px;
          border-bottom: 1px solid #ddd;
          font-size: 14px;
          color: #444;
          vertical-align: top;
        }
        .status-select,
        .delivery-select {
          width: 100%;
          padding: 7px;
          border: 1px solid #11a941;
          border-radius: 5px;
          background: white;
          margin-bottom: 7px;
        }
        .status-select:disabled {
          background: #e9ecef;
          cursor: not-allowed;
          opacity: 1;
        }
        .cancelled-status {
          color: #dc3545;
          font-weight: bold;
          margin-top: 5px;
          font-size: 12px;
        }
        .delete-order-btn,
        .delete-person-btn {
          border: none;
          background: #dc3545;
          color: white;
          padding: 7px 10px;
          border-radius: 5px;
          cursor: pointer;
        }
        .no-orders {
          text-align: center;
          padding: 40px;
          color: gray;
        }
        .delivery-management {
          margin-bottom: 25px;
          padding: 20px;
          background: #f4fff7;
          border: 1px solid #d6f5df;
          border-radius: 10px;
        }
        .delivery-management-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }
        .delivery-management-header h4 {
          margin: 0;
          color: #333;
        }
        .delivery-form {
          background: white;
          padding: 20px;
          border: 1px solid #ddd;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .delivery-form input {
          width: 100%;
          padding: 11px;
          border: 1px solid #ccc;
          border-radius: 5px;
          margin-bottom: 12px;
          box-sizing: border-box;
        }
        .delivery-form-actions {
          display: flex;
          gap: 10px;
        }
        .cancel-delivery-btn {
          background: #6c757d;
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 5px;
          cursor: pointer;
        }
        .delivery-people-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        .delivery-person-item {
          background: white;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 7px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 13px;
        }
        .delivery-person-item strong {
          color: #11a941;
          font-size: 15px;
        }
        .delivery-assign-box {
          margin-top: 10px;
          min-width: 180px;
        }
        .assign-btn {
          width: 100%;
          padding: 7px;
        }
        .assigned-person {
          margin-top: 8px;
          padding: 8px;
          background: #eaf8ee;
          border-radius: 5px;
          font-size: 12px;
          line-height: 1.7;
        }
        .product-management-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          gap: 10px;
        }
        .product-management-header h3 {
          color: #333;
          margin: 0;
        }
        .category-filter {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 22px;
        }
        .category-filter button {
          border: 1px solid #11a941;
          background: white;
          color: #11a941;
          padding: 9px 15px;
          border-radius: 5px;
          cursor: pointer;
          transition: 0.3s;
        }
        .category-filter button:hover,
        .category-filter button.active {
          background: #11a941;
          color: white;
        }
        /* ADD PRODUCT FORM */
        .add-product-form {
          background: #f4fff7;
          border: 1px solid #d6f5df;
          padding: 22px;
          border-radius: 9px;
          margin-bottom: 22px;
        }
        .add-product-form h4 {
          color: #333;
          margin-bottom: 18px;
        }
        .product-form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }
        .product-form-grid input,
        .product-form-grid select,
        .product-form-grid textarea {
          width: 100%;
          padding: 11px;
          border: 1px solid #ccc;
          border-radius: 5px;
          outline: none;
          background: white;
          box-sizing: border-box;
        }
        .product-form-grid textarea {
          min-height: 85px;
          resize: vertical;
        }
        .product-form-grid input:focus,
        .product-form-grid select:focus,
        .product-form-grid textarea:focus {
          border-color: #11a941;
        }
        .product-form-full {
          grid-column: 1 / -1;
        }
        .product-image-preview {
          width: 100px;
          height: 100px;
          object-fit: contain;
          background: white;
          border: 1px solid #ddd;
          border-radius: 6px;
          padding: 5px;
          margin-top: 10px;
        }
        .product-form-actions {
          display: flex;
          gap: 10px;
          margin-top: 18px;
        }
        .save-product-btn {
          background: #11a941;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 5px;
          cursor: pointer;
        }
        .cancel-product-btn {
          background: #6c757d;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 5px;
          cursor: pointer;
        }
        .product-table-box {
          overflow-x: auto;
        }
        .product-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 750px;
        }
        .stock-update-actions {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: 12px;
          white-space: nowrap;
        }
        .stock-update-actions .stock-input {
          width: 80px;
          height: 38px;
          padding: 6px 8px;
          border: 1px solid #ccc;
          border-radius: 5px;
          margin: 0;
        }
        .stock-update-actions .btn1 {
          background: #198754;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 5px;
          cursor: pointer;
        }
        .stock-update-actions .btn1:hover {
          background: #146c43;
        }
        .delete-product-btn {
          background: #dc3545;
          color: white;
          border: none;
          padding: 8px 12px;
          border-radius: 5px;
          cursor: pointer;
          white-space: nowrap;
        }         
        .delete-product-btn:hover {
          background: #bb2d3b;
        }
        .product-table th {
          background: #11a941;
          color: white;
          padding: 12px;
        }
        .product-table td {
          padding: 12px;
          border-bottom: 1px solid #ddd;
          text-align: center;
        }
        .product-table img {
          width: 65px;
          height: 65px;
          object-fit: contain;
        }
        .low-stock {
          color: #dc3545;
          font-weight: bold;
        }
      `}</style>
      <div className="admin-page">
        <div className="admin-header">
          <h2><span>Green Land</span> Admin Dashboard</h2>
          <button className="logout-btn" onClick={handleLogout} > <i className="bi bi-box-arrow-right"></i> Logout </button>
        </div>
        {/* TOTAL ORDERS */}
        <div className="total-orders-card">
          <div>
            <h4>Total Orders</h4>
            <h2>{orders.length}</h2>
          </div>
          <i className="bi bi-bag-check total-orders-icon"></i>
        </div>
        {/* CUSTOMER ORDERS */}
        <div className="orders-box">
          <h3><i className="bi bi-bag-check"></i> Customer Orders</h3>
          {orders.length === 0 ? (
            <div className="no-orders">
              <i className="bi bi-inbox"></i>
              <p>No orders available</p>
            </div>
          ) : (
            <table className="order-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer Email</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Products</th>
                  <th>Payment</th>
                  <th>Total</th>
                  <th>Date</th>
                  <th>Status / Delivery</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => {
                  const orderId = order.id || order.orderId
                  return (
                    <tr key={orderId || index}>
                      <td>{orderId}</td>
                      <td>
                        {order.userEmail || order.email || order.customerEmail}
                      </td>
                      <td>{order.name || order.customerName}</td>
                      <td>{order.phone || order.customerPhone}</td>
                      <td>
                        {order.address || order.deliveryAddress},
                        {" "}{order.city} - {order.pincode}
                        </td>
                      <td>
                        {order.products?.map((product, productIndex) => (
                          <div key={product.id || productIndex}>
                            {product.title || product.name} × {product.quantity || 1}
                            <br />
                            <small>
                              ₹{Number(product.price || 0) * (product.quantity || 1)}
                            </small>
                          </div>
                        ))}
                      </td>
                      <td>{order.payment || order.paymentMethod || "Cash on Delivery"}</td>
                      <td>₹{order.total}</td>
                      <td>{order.date}</td>
                      <td>
                        <select className="status-select" value={order.status || "Pending"} disabled={ order.status === "Cancelled" || order.status === "Delivered" } onChange={e => handleStatusChange(orderId, e.target.value) } >
                          <option value="Pending">Pending</option>
                          <option value="Packing">Packing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered" disabled={order.status !== "Delivered"} > Delivered </option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        {order.status === "Delivered" && (
                          <div className="text-success fw-bold small">
                            <i className="bi bi-check-circle-fill"></i>
                            {" "}Delivered by Delivery Person
                          </div>
                        )}
                        {order.status === "Cancelled" && (
                          <div className="cancelled-status">
                            {order.cancellationMessage || "Order Cancelled"}
                            {order.cancelledAt && (
                              <div>
                                {new Date(order.cancelledAt).toLocaleString()}
                              </div>
                            )}
                          </div>
                        )}
                        {order.status === "Out for Delivery" && (
                          <div className="delivery-assign-box">
                            <select className="delivery-select" value={selectedDeliveryPeople[orderId] || order.deliveryPerson?.id || ""} onChange={e => handleDeliveryPersonChange(orderId, e.target.value)}>
                              <option value="">Select Delivery Person</option>
                              {deliveryPeople.map(person => (
                                <option key={person.id} value={person.id} >{person.name}</option>
                              ))}
                            </select>
                            <button className="assign-btn" onClick={() => handleAssignDeliveryPerson(orderId)} > <i className="bi bi-person-check"></i> Assign </button>
                            {order.deliveryPerson && (
                              <div className="assigned-person">
                                <strong>Assigned:</strong>{" "}
                                {order.deliveryPerson.name}
                                <br />
                                <strong>Phone:</strong>{" "}
                                {order.deliveryPerson.phone}
                                <br />
                                <strong>Vehicle:</strong>{" "}
                                {order.deliveryPerson.vehicle}
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                      <td><button className="delete-order-btn" onClick={() => handleDeleteOrder(orderId)}><i className="bi bi-trash"></i> Delete</button></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
        {/* DELIVERY MANAGEMENT */}
        <div className="delivery-management">
          <div className="delivery-management-header">
            <h4><i className="bi bi-truck"></i> Delivery Management</h4>
            <button className="add-delivery-btn" onClick={() => setShowDeliveryForm(!showDeliveryForm)} > <i className="bi bi-person-plus"></i> Add Delivery Person </button>
          </div>
          {showDeliveryForm && (
            <form className="delivery-form" onSubmit={handleAddDeliveryPerson} >
              <h5>Add New Delivery Person</h5>
              <input type="text" placeholder="Enter delivery person name" value={newDeliveryPerson.name} onChange={e => setNewDeliveryPerson({ ...newDeliveryPerson, name: e.target.value })} required />
              <input type="tel" placeholder="Enter 10 digit phone number" maxLength="10" value={newDeliveryPerson.phone} onChange={e => setNewDeliveryPerson({ ...newDeliveryPerson, phone: e.target.value.replace(/\D/g, "") })} required />
              <input type="text" placeholder="Enter vehicle number" value={newDeliveryPerson.vehicle} onChange={e => setNewDeliveryPerson({ ...newDeliveryPerson, vehicle: e.target.value })} required />
              <div className="delivery-form-actions">
                <button type="submit" className="save-delivery-btn" > Save Delivery Person </button>
                <button type="button" className="cancel-delivery-btn" onClick={() => setShowDeliveryForm(false)} > Cancel </button>
              </div>
            </form>
          )}
          <div className="delivery-people-list">
            {deliveryPeople.length === 0 ? (
              <p>No delivery persons available.</p>
            ) : (
              deliveryPeople.map(person => (
                <div className="delivery-person-item" key={person.id} >
                  <strong>{person.name}</strong>
                  <span><i className="bi bi-telephone"></i> {person.phone}</span>
                  <span><i className="bi bi-bicycle"></i> {person.vehicle}</span>
                  <button className="delete-person-btn" onClick={() => handleDeleteDeliveryPerson(person.id)}><i className="bi bi-trash"></i> Delete Person</button>
                </div>
              ))
            )}
          </div>
        </div>
        {/* PRODUCT STOCK MANAGEMENT */}
        <div className="product-management">
          <div className="product-management-header">
            <h3><i className="bi bi-box-seam"></i>Product Stock Management</h3>
            <button className="add-product-btn" onClick={() => setShowProductForm(!showProductForm)} > <i className="bi bi-plus-circle"></i> Add Product </button>
          </div>
          {/* ADD PRODUCT FORM */}
          {showProductForm && (
            <form className="add-product-form" onSubmit={handleAddProduct} >
              <h4><i className="bi bi-plus-square"></i> Add New Product</h4>
              <div className="product-form-grid">
                <input type="text" name="title" placeholder="Enter Product Name" value={newProduct.title} onChange={handleProductChange} required />
                <select name="subtitle" value={newProduct.subtitle} onChange={handleProductChange} required >
                  <option value="Indoorplant">Indoor Plants</option>
                  <option value="Outdoorplant">Outdoor Plants</option>
                  <option value="Flowerplant">Flowering Plants</option>
                  <option value="Pots">Plant Pots</option>
                  <option value="Garden Tools">Plant Tools</option>
                </select>
                <input type="number" name="price" min="1" step="0.01" placeholder="Enter Product Price" value={newProduct.price} onChange={handleProductChange} required />
                <input type="number" name="stock" min="0" step="1" placeholder="Enter Initial Stock" value={newProduct.stock} onChange={handleProductChange} required />
                <textarea className="product-form-full" name="description" placeholder="Enter Product Description" value={newProduct.description} onChange={handleProductChange} required />
                <div className="product-form-full">
                  <label className="form-label fw-bold">Upload Product Image</label>
                  <input type="file" accept="image/*" onChange={handleProductImage} required={!newProduct.Image} />
                  {newProduct.Image && (
                    <div>
                      <img src={newProduct.Image} alt="Product Preview" className="product-image-preview" />
                    </div>
                  )}
                </div>
              </div>
              <div className="product-form-actions">
                <button type="submit" className="save-product-btn" > <i className="bi bi-check-circle"></i> Save Product </button>
                <button
                  type="button"
                  className="cancel-product-btn"
                  onClick={() => {
                    setShowProductForm(false)

                    setNewProduct({
                      title: "",
                      subtitle: "Indoorplant",
                      description: "",
                      price: "",
                      Image: "",
                      stock: ""
                    })
                  }}
                >Cancel</button>
              </div>
            </form>
          )}
          {/* CATEGORY FILTER */}
          <div className="category-filter">
            {categories.map(category => (
              <button key={category.value} className={selectedCategory === category.value ? "active" : ""} onClick={() => setSelectedCategory(category.value)} > {category.label} </button>
            ))}
          </div>
          {/* PRODUCT TABLE */}
          <div className="product-table-box">
            <table className="product-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Current Stock</th>
                  <th>Update Stock</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="6">No Products Found<br /><small>Add a product or open the Product Page to load existing products.</small></td>
                  </tr>
                ) : (
                  filteredProducts.map(product => {
                    const currentStock = stockData[product.id]
                    return (
                      <tr key={product.id}>
                        <td><img src={product.Image} alt={product.title} /></td>
                        <td>{product.title}</td>
                        <td>{product.subtitle}</td>
                        <td>₹{product.price}</td>
                        <td>
                          {currentStock === undefined ? (
                            <span className="text-muted">Not Set</span>
                          ) : (
                            <>
                              <span className={currentStock <= 5 ? "low-stock" : "text-success"}>{currentStock}</span>
                              {currentStock <= 5 && (
                                <div className="low-stock">
                                  {currentStock === 0
                                    ? "Out of Stock"
                                    : "Low Stock"}
                                </div>
                              )}
                            </>
                          )}
                        </td>
                        <td>
                          <div className="stock-update-actions">
                            <input type="number" min="0" step="1" className="stock-input" value={stockInputs[product.id] ?? currentStock ?? 0} onChange={e => setStockInputs(prev => ({ ...prev, [product.id]: e.target.value }))} />
                            <button className="btn1" onClick={() => handleUpdateStock(product.id)} > Update </button>
                            <td>
                              <button className="delete-product-btn" onClick={() => handleDeleteProduct(product.id)} > <i className="bi bi-trash"></i> Delete
                              </button>
                            </td>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
export default Admin
