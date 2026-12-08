import './App.css';
import Checkout from './Component/Checkout'
import Admin from './Component/Admin'
import Header from './Component/Header';
import Home from './Component/Home'
import Product from './Component/Product'
import Cart from './Component/Cart'
import Categories from './Component/Categories'
import Plantcare from './Component/Plantcare'
import Contact from './Component/Contact'
import Wishlist from './Component/Wishlist'
import Profile from './Component/Profile';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './Component/Footer';
import CartProvider from './Component/Provider/CartProvider';
import Signup from './Component/Signup';
import Login from './Component/Login';
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Delivery from './Component/Delivery'
function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
      />
      <CartProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/product' element={<Product />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/cate' element={<Categories />} />
            <Route path='/care' element={<Plantcare />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/care' element={<Plantcare />} />
            <Route path='/wish' element={<Wishlist />} />
            <Route path='/sign' element={<Signup />} />
            <Route path="/profile" element={<Profile />}/>
            <Route path='/login' element={<Login />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/delivery" element={<Delivery />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </>
  );
}

export default App;
