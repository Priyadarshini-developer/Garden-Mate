
import React, { createContext, useState } from "react"

export const CartContext = createContext()
export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([])
    const getLoggedInUser = () => {
        return JSON.parse(localStorage.getItem("loggedInUser"))
    }
    // LOAD CURRENT USER CART
    const loadUserCart = (user) => {
        if (!user) {
            setCartItems([])
            return
        }
        const cartKey = `cart_${user.email}`
        const savedCart = JSON.parse(localStorage.getItem(cartKey)) || []
        setCartItems(savedCart)
    }
    // ADD TO CART
    const addToCart = (product) => {
        const user = getLoggedInUser()
        if (!user) return
        const cartKey = `cart_${user.email}`
        const savedCart = JSON.parse(localStorage.getItem(cartKey)) || []
        const existingProduct = savedCart.find(
            item => item.id === product.id
        )
        //QUANTITY INC
        let updatedCart
        if (existingProduct) {
            updatedCart = savedCart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: (item.quantity || 1) + 1 }
                    : item
            )
        } 
        //ADD A PRODUCT TO CART
        else {
            updatedCart = [
                ...savedCart,
                { ...product, quantity: 1 }
            ]
        }
        localStorage.setItem(cartKey, JSON.stringify(updatedCart))
        setCartItems(updatedCart)
    }
    // REMOVE FROM CART
    const removeFromCart = (id) => {
        const user = getLoggedInUser()
        if (!user) return
        const cartKey = `cart_${user.email}`
        const savedCart = JSON.parse(localStorage.getItem(cartKey)) || []
        const updatedCart = savedCart.filter(item => item.id !== id)
        localStorage.setItem(cartKey, JSON.stringify(updatedCart))
        setCartItems(updatedCart)
    }
    // UPDATE CART
    const updateCart = (updatedCart) => {
        const user = getLoggedInUser()
        if (!user) {
            setCartItems([])
            return
        }
        const cartKey = `cart_${user.email}`
        localStorage.setItem(cartKey, JSON.stringify(updatedCart))
        setCartItems(updatedCart)
    }
    // CLEAR CURRENT USER CART
    const clearCart = () => {
        const user = getLoggedInUser()
        if (!user) {
            setCartItems([])
            return
        }
        const cartKey = `cart_${user.email}`
        localStorage.setItem(cartKey, JSON.stringify([]))
        setCartItems([])
    }
    return (
        <CartContext.Provider value={{cartItems,addToCart,removeFromCart,updateCart,loadUserCart,clearCart}} >
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider
