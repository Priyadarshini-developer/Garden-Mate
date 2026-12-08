import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Carousel } from 'react-bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import sliderOne from './Assets/image.png'
import sliderTwo from './Assets/image3.png'
import sliderFour from './Assets/image4.png'
import img1 from './Assets/i-plant.png'
import img2 from './Assets/o-plant.png'
import img3 from './Assets/f-plant.png'
import img4 from './Assets/pot.png'
import img5 from './Assets/tool.png'

const Home = () => {
  const navigate = useNavigate()
  const handleCategory = (category) => {
    const categoryMap = {
      "Indoor Plants": "Indoorplant",
      "Outdoor Plants": "Outdoorplant",
      "Flowering Plants": "Flowerplant",
      "Plant Pots": "Pots",
      "Plant Tool": "Garden Tools"
    }
    navigate(`/product?category=${encodeURIComponent(categoryMap[category])}`)
  }
  const collection = [
    { id: 1, title: "Indoor Plants", image: img1 },
    { id: 2, title: "Outdoor Plants", image: img2 },
    { id: 3, title: "Flowering Plants", image: img3 },
    { id: 4, title: "Plant Pots", image: img4 },
    { id: 5, title: "Plant Tool", image: img5 }
  ]
  return (
    <>
      <section className='body'>
        <Carousel interval={2000} fade>
          <Carousel.Item>
            <img src={sliderOne} alt="slider" width='100% ' height='500px' />
            <Carousel.Caption className='c1'>
              <p>GREEN LIVING   *   BETTER TOMORROW</p>
              <h1>Bring <span> Nature </span> Into<br />Your Home</h1>
              <p className='text-black'>Discover beautiful plants,gardening tools and<br />everything you need to grow a greener,healthier life.</p>
              <button className='btn bg-black text-white' onClick={() => navigate("/product")}>Shop Plants</button>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img src={sliderTwo} alt="slider" width='100%' height='500px' />
            <Carousel.Caption className='c1'>
              <p>GREEN LIVING   *   BETTER TOMORROW</p>
              <h1>Bring <span> Nature </span> Into<br />Your Home</h1>
              <p className='text-black'>Discover beautiful plants,gardening tools and<br />everything you need to grow a greener,healthier life.</p>
              <button className='btn bg-black text-white' onClick={() => navigate("/product")}>Shop Plants</button>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img src={sliderFour} alt="slider" width='100%' height='500px' />
            <Carousel.Caption className='c1'>
              <p>GREEN LIVING   *   BETTER TOMORROW</p>
              <h1>Bring <span> Nature </span> Into<br />Your Home</h1>
              <p className='text-black'>Discover beautiful plants,gardening tools and<br />everything you need to grow a greener,healthier life.</p>
              <button className='btn bg-black text-white' onClick={() => navigate("/product")}>Shop Plants</button>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </section>
      <section className='body1'>
        <p >SHOP BY CATEGORY</p>
        <h3>Explore Our <span>Categories</span></h3>
        <p className='text-black'>Find the perfect plants and gardening essentials for your space.</p>
        <div className='container'>
          <div className='row flex-nowrap justify-content-between'>
            {
              collection.map((items) => (
                <div className='card my-5 mx-auto' key={items.id} onClick={() => handleCategory(items.title)} style={{ cursor: "pointer" }}>
                  <img src={items.image} alt={items.title} />
                  <h4 className='text-center'>{items.title}</h4>
                  <button className='btn btn-outline-light' onClick={() => handleCategory(items.title)}> <i className='bi bi-arrow-right'></i> </button>
                </div>
              ))
            }
          </div>
        </div>
      </section>
      <section className='body2'>
        <p>WHY CHOOSE GARDENMATE</p>
        <h3>We Make Plant Care <span>Easy</span></h3>
        <div className='box-container'>
          <div className='box'>
            <i className='bi bi-stars'>Premium Quality</i>
            <p>Healthy plants and genuine products</p>
          </div>
          <div className='box'>
            <i className='bi bi-truck'>Fast Delivery</i>
            <p>On-time delivery to your doorstep</p>
          </div>
          <div className='box'>
            <i className='bi bi-credit-card'>Secure Payment</i>
            <p>Safe and trusted transaction</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
