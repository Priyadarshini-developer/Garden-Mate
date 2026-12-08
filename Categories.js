
import React from 'react'
import { useNavigate } from 'react-router-dom'

import img1 from './Assets/i-plant.png'
import img2 from './Assets/o-plant.png'
import img3 from './Assets/f-plant.png'
import img4 from './Assets/pot.png'
import img5 from './Assets/tool.png'

const Categories = () => {
  const navigate = useNavigate()
  const collection = [
    { id: 1, title: "Indoor Plants", image: img1 },
    { id: 2, title: "Outdoor Plants", image: img2 },
    { id: 3, title: "Flowering Plants", image: img3 },
    { id: 4, title: "Plant Pots", image: img4 },
    { id: 5, title: "Plant Tool", image: img5 }
  ]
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
  return (
    <>
      <section className='body1'>
        <p>SHOP BY CATEGORY</p>
        <h3>Explore Our <span>Categories</span></h3>
        <p className='text-black'>Find the perfect plants and gardening essentials for your space.</p>
        <div className='container'>
          <div className='row flex-nowrap justify-content-between'>
            {
              collection.map((items) => (
                <div className='card my-5 mx-auto' key={items.id}>
                  <img src={items.image} alt={items.title} />
                  <h4 className='text-center'>{items.title}</h4>
                  <button className='btn btn-outline-light' onClick={() => handleCategory(items.title)} > <i className='bi bi-arrow-right'></i> </button>
                </div>
              ))
            }
          </div>
        </div>
      </section>
    </>
  )
}

export default Categories
