import React, { useContext, useState, useEffect, useMemo } from 'react'
import { CartContext } from './Provider/CartProvider'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'

// INDOOR
import img from './Assets/Indoor/bamboo.png'
import img1 from './Assets/Indoor/aglaonema.png'
import img2 from './Assets/Indoor/snake.png'
import img3 from './Assets/Indoor/anthurium.png'
import img4 from './Assets/Indoor/syngonium.png'
import img5 from './Assets/Indoor/peacock.png'
import img6 from './Assets/Indoor/broken.png'
import img7 from './Assets/Indoor/satin.png'
import img9 from './Assets/Indoor/peperomia.png'
import img10 from './Assets/Indoor/calathea-ornata.png'
import img11 from './Assets/Indoor/bloom.png'
import img12 from './Assets/Indoor/Areca.png'
import img13 from './Assets/Indoor/zz.png'
import img14 from './Assets/Indoor/spider.png'
import img15 from './Assets/Indoor/succulent.png'
import img16 from './Assets/Indoor/rubber.png'

// OUTDOOR
import img18 from './Assets/Outdoor/banana.png'
import img19 from './Assets/Outdoor/bilva.png'
import img20 from './Assets/Outdoor/bird-of-paeadise.png'
import img21 from './Assets/Outdoor/curry-leave.png'
import img22 from './Assets/Outdoor/grapes.png'
import img23 from './Assets/Outdoor/dragon.png'
import img24 from './Assets/Outdoor/guva.png'
import img25 from './Assets/Outdoor/lemon-grassplant.png'
import img26 from './Assets/Outdoor/Kalpavriksha.png'
import img27 from './Assets/Outdoor/litchi.png'
import img28 from './Assets/Outdoor/mango.png'
import img29 from './Assets/Outdoor/mulberry.png'
import img30 from './Assets/Outdoor/neem.png'
import img31 from './Assets/Outdoor/orange.png'
import img32 from './Assets/Outdoor/thulasi.png'

// FLOWER
import img33 from './Assets/Flower/btn-rose.png'
import img34 from './Assets/Flower/Creeper.png'
import img35 from './Assets/Flower/Hibiscus.png'
import img36 from './Assets/Flower/jasmine.png'
import img37 from './Assets/Flower/Kanakambaram.png'
import img38 from './Assets/Flower/lotus.png'
import img40 from './Assets/Flower/multi.png'
import img41 from './Assets/Flower/nithyamalli.png'
import img42 from './Assets/Flower/red.png'
import img43 from './Assets/Flower/white.png'
import img44 from './Assets/Flower/yellow.png'
import img45 from './Assets/Flower/Palash.png'
import img46 from './Assets/Flower/paneer.png'

// POTS
import img47 from './Assets/Pots/Terracotta.png'
import img48 from './Assets/Pots/t1.png'
import img49 from './Assets/Pots/t3.png'
import img50 from './Assets/Pots/t4.png'
import img51 from './Assets/Pots/t5.png'
import img52 from './Assets/Pots/ceramic4.png'
import img53 from './Assets/Pots/ceramic.png'
import img54 from './Assets/Pots/c2.png'
import img55 from './Assets/Pots/c3.png'
import img56 from './Assets/Pots/self-water.png'
import img57 from './Assets/Pots/plastic.png'
import img58 from './Assets/Pots/plastic1.png'
import img59 from './Assets/Pots/rectangular.png'
import img60 from './Assets/Pots/Metal.png'
import img61 from './Assets/Pots/basket.png'
import img62 from './Assets/Pots/cement.png'
import img63 from './Assets/Pots/hanging.png'

// TOOLS
import img64 from './Assets/Tools/cutter.png'
import img65 from './Assets/Tools/fork.png'
import img66 from './Assets/Tools/gloves.png'
import img67 from './Assets/Tools/hoe.png'
import img68 from './Assets/Tools/PruningShears.png'
import img69 from './Assets/Tools/rake.png'
import img70 from './Assets/Tools/SoilScoop.png'
import img72 from './Assets/Tools/spry.png'
import img74 from './Assets/Tools/water.png'
import img75 from './Assets/Tools/Weeder.png'

const Product = () => {
  const [Search, setSearch] = useState("")
  const [stockData, setStockData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("productStock")) || {}
    } catch {
      return {}
    }
  })
  const [searchParams] = useSearchParams()

  const [Categories, setCategories] = useState(
    searchParams.get("category") || "all"
  )
  useEffect(() => {
    setSearch(searchParams.get("search") || "")
  }, [searchParams])
  // DELETED PRODUCT IDS IN ADMIN
  const [deletedProductIds, setDeletedProductIds] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("deletedProductIds") || "[]"
      ).map(String)
    } catch {
      return []
    }
  })

  useEffect(() => {
    setCategories(searchParams.get("category") || "all")
  }, [searchParams])

  const navigate = useNavigate()
  const { addToCart, cartItems } = useContext(CartContext)
  //Current login user
  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
  )
  //products
  const collection = useMemo(() => [
    //INDOOR
    { id: 1, title: "Lucky Bamboo Plant", subtitle: "Indoorplant", description: "A beautiful indoor plant for home and office decoration.", price: 199, Image: img },
    { id: 2, title: "Red Aglaonema Plant", subtitle: "Indoorplant", description: "A beautiful red and green foliage plant, perfect for indoor decoration.", price: 799, Image: img1 },
    { id: 3, title: "Snake Plant", subtitle: "Indoorplant", description: "An easy-care indoor plant with tall, sword-shaped leaves.", price: 549, Image: img2 },
    { id: 4, title: "Anthurium Red Plant", subtitle: "Indoorplant", description: "A stunning plant with glossy green leaves and bright red flowers.", price: 599, Image: img3 },
    { id: 5, title: "Syngonium Albo Variegata Plant", subtitle: "Indoorplant", description: "A decorative plant with attractive green and white leaves.", price: 149, Image: img4 },
    { id: 6, title: "Peacock Plant", subtitle: "Indoorplant", description: "A beautiful indoor plant for home and office decoration.", price: 299, Image: img5 },
    { id: 7, title: "Philodendron Broken Heart Plant", subtitle: "Indoorplant", description: "A tropical plant with distinctive split leaves for indoor spaces.", price: 249, Image: img6 },
    { id: 8, title: "Silver Satin Pothos Plant", subtitle: "Indoorplant", description: "A charming trailing plant with silver-patterned green leaves.", price: 199, Image: img7 },
    { id: 10, title: "Peperomia Plant", subtitle: "Indoorplant", description: "A small decorative plant ideal for desks, shelves, and tabletops.", price: 259, Image: img9 },
    { id: 11, title: "Calathea Ornata Plant", subtitle: "Indoorplant", description: "A lovely green plant that adds a fresh touch to your indoor decoration.", price: 199, Image: img10 },
    { id: 12, title: "Bloom Coin Plant", subtitle: "Indoorplant", description: "A beautiful indoor plant for home and office decoration.", price: 199, Image: img11 },
    { id: 13, title: "Areca Palm Plant", subtitle: "Indoorplant", description: "A beautiful indoor plant for home and office decoration.", price: 199, Image: img12 },
    { id: 14, title: "Zamioculcas Zamiifolia", subtitle: "Indoorplant", description: "A beautiful indoor plant for home and office decoration.", price: 199, Image: img13 },
    { id: 15, title: "Spider Plant", subtitle: "Indoorplant", description: "A beautiful indoor plant for home and office decoration.", price: 199, Image: img14 },
    { id: 16, title: "Gasteria Live Succulent Plant", subtitle: "Indoorplant", description: "A beautiful indoor plant for home and office decoration.", price: 199, Image: img15 },
    { id: 17, title: "Rubber Plant", subtitle: "Indoorplant", description: "A beautiful indoor plant for home and office decoration.", price: 199, Image: img16 },
    //OUTDOOR
    { id: 18, title: "Banana Plant", subtitle: "Outdoorplant", description: "A fast-growing plant that produces delicious bananas and adds greenery to your garden.", price: 199, Image: img18 },
    { id: 19, title: "Bilva Plant", subtitle: "Outdoorplant", description: "A sacred plant known for its traditional importance and medicinal uses.", price: 149, Image: img19 },
    { id: 20, title: "Bird of Paradise Plant", subtitle: "Outdoorplant", description: "A sacred plant known for its traditional importance and medicinal uses.", price: 799, Image: img20 },
    { id: 21, title: "Curry Leaf Plant", subtitle: "Outdoorplant", description: "An aromatic plant whose fresh leaves are widely used in Indian cooking.", price: 149, Image: img21 },
    { id: 22, title: "Grapes Plant", subtitle: "Outdoorplant", description: "A climbing fruit plant that produces juicy grapes with proper sunlight and care.", price: 299, Image: img22 },
    { id: 23, title: "Dragon Fruit Plant", subtitle: "Outdoorplant", description: "An exotic cactus plant that produces fruits and grows well in warm climates.", price: 349, Image: img23 },
    { id: 24, title: "Guava Plant", subtitle: "Outdoorplant", description: "A popular fruit plant that produces nutritious guavas rich in vitamin C.", price: 199, Image: img24 },
    { id: 25, title: "Lemongrass Plant", subtitle: "Outdoorplant", description: "A fragrant herb commonly used in herbal tea and cooking.", price: 99, Image: img25 },
    { id: 26, title: "Kalpavriksha Plant", subtitle: "Outdoorplant", description: "A traditional name associated with a wish-fulfilling plant,ideal for a  garden collection.", price: 499, Image: img26 },
    { id: 27, title: "Litchi Plant", subtitle: "Outdoorplant", description: "A tropical fruit tree that produces sweet and juicy litchi fruits.", price: 399, Image: img27 },
    { id: 28, title: "Mango Plant", subtitle: "Outdoorplant", description: "A popular tropical fruit tree that produces delicious mangoes during the fruiting season.", price: 249, Image: img28 },
    { id: 29, title: "Mulberry Plant", subtitle: "Outdoorplant", description: "A fruit-bearing plant that produces sweet berries and grows well in warm conditions.", price: 149, Image: img29 },
    { id: 30, title: "Neem Plant", subtitle: "Outdoorplant", description: "A hardy tree valued for its traditional uses and ability to provide shade.", price: 199, Image: img30 },
    { id: 31, title: "Orange Plant", subtitle: "Outdoorplant", description: "A fruit-bearing citrus plant that produces juicy oranges with proper sunlight and care.", price: 349, Image: img31 },
    { id: 32, title: "Tulsi Plant", subtitle: "Outdoorplant", description: "An herb widely grown in Indian homes for its traditional and cultural importance.", price: 99, Image: img32 },
    //FLOWER
    { id: 33, title: "Button Rose", subtitle: "Flowerplant", description: "A compact flowering plant that produces beautiful rose blooms in vibrant colours.", price: 149, Image: img33 },
    { id: 34, title: "Creeper Plant", subtitle: "Flowerplant", description: "A climbing plant that adds natural beauty to fences, walls, and garden arches.", price: 199, Image: img34 },
    { id: 35, title: "Hibiscus Plant", subtitle: "Flowerplant", description: "A tropical flowering plant known for its large, colourful flowers and lush green leaves.", price: 149, Image: img35 },
    { id: 36, title: "Jasmine Plant", subtitle: "Flowerplant", description: "A fragrant flowering plant that produces delicate white flowers, perfect for gardens.", price: 99, Image: img36 },
    { id: 37, title: "Kanakambaram Plant", subtitle: "Flowerplant", description: "A popular flowering plant known for its bright orange blooms and traditional beauty.", price: 99, Image: img37 },
    { id: 38, title: "Lotus Plant", subtitle: "Flowerplant", description: "An elegant aquatic plant that produces flowers and grows in ponds or water.", price: 249, Image: img38 },
    { id: 40, title: "Multicolor Rose Plant", subtitle: "Flowerplant", description: "A decorative rose plant featuring colourful blooms that bring charm to any garden.", price: 299, Image: img40 },
    { id: 41, title: "Nithyamalli Plant", subtitle: "Flowerplant", description: "A fragrant jasmine variety that produces delicate white flowers .", price: 99, Image: img41 },
    { id: 42, title: "Red Rose Plant", subtitle: "Flowerplant", description: "A classic flowering plant known for its beautiful red blooms and romantic appeal.", price: 149, Image: img42 },
    { id: 43, title: "White Rose Plant", subtitle: "Flowerplant", description: "An elegant rose plant with pure white flowers, perfect for peaceful garden spaces.", price: 149, Image: img43 },
    { id: 44, title: "Yellow Rose Plant", subtitle: "Flowerplant", description: "A bright flowering plant that produces cheerful yellow roses.", price: 149, Image: img44 },
    { id: 45, title: "Palash Flower Plant", subtitle: "Flowerplant", description: "A striking flowering tree known for its vibrant orange-red blossoms.", price: 299, Image: img45 },
    { id: 46, title: "Paneer Rose Plant", subtitle: "Flowerplant", description: "A fragrant rose variety traditionally used in rose water, garlands, and floral decorations.", price: 199, Image: img46 },
    //POTS
    { id: 47, title: "Terracotta Pot 1", subtitle: "Pots", description: "A natural clay pot that provides a traditional look and allows good airflow for plant roots.", price: 149, Image: img47 },
    { id: 48, title: "Terracotta Pot 2", subtitle: "Pots", description: "A durable clay pot ideal for growing small indoor and outdoor plants.", price: 199, Image: img48 },
    { id: 49, title: "Terracotta Pot 3", subtitle: "Pots", description: "A classic terracotta pot that adds a rustic touch to your garden.", price: 249, Image: img49 },
    { id: 50, title: "Terracotta Pot 4", subtitle: "Pots", description: "A breathable clay pot suitable for herbs, flowers, and small plants.", price: 179, Image: img50 },
    { id: 51, title: "Terracotta Pot 5", subtitle: "Pots", description: "A traditional clay planter perfect for decorating balconies and gardens.", price: 299, Image: img51 },
    { id: 52, title: "Ceramic Pot 1", subtitle: "Pots", description: "A stylish ceramic pot that enhances your home decor with an elegant finish.", price: 349, Image: img52 },
    { id: 53, title: "Ceramic Pot 2", subtitle: "Pots", description: "A decorative ceramic planter suitable for indoor plants and tabletops.", price: 399, Image: img53 },
    { id: 54, title: "Ceramic Pot 3", subtitle: "Pots", description: "A glossy ceramic pot that brings colour and style to your plant collection.", price: 449, Image: img54 },
    { id: 55, title: "Ceramic Pot 4", subtitle: "Pots", description: "An elegant ceramic planter ideal for small houseplants and decorative spaces.", price: 499, Image: img55 },
    { id: 56, title: "Self-Watering Pot", subtitle: "Pots", description: "A convenient self-watering pot that helps maintain moisture for your plants.", price: 299, Image: img56 },
    { id: 57, title: "Plastic Pot 1", subtitle: "Pots", description: "A lightweight plastic pot suitable for everyday indoor and outdoor gardening.", price: 79, Image: img57 },
    { id: 58, title: "Plastic Pot 2", subtitle: "Pots", description: "An affordable plastic planter that is easy to move and maintain.", price: 99, Image: img58 },
    { id: 59, title: "Plastic Pot 3", subtitle: "Pots", description: "A durable plastic pot ideal for growing flowers, herbs, and small plants.", price: 129, Image: img59 },
    { id: 60, title: "Metal Pot", subtitle: "Pots", description: "A modern metal planter that adds an industrial style to your garden decor.", price: 399, Image: img60 },
    { id: 61, title: "Basket Pot", subtitle: "Pots", description: "A decorative basket-style planter that adds a natural and rustic touch to your home.", price: 249, Image: img61 },
    { id: 62, title: "Cement Pot", subtitle: "Pots", description: "A sturdy cement planter suitable for outdoor plants and contemporary garden spaces.", price: 299, Image: img62 },
    { id: 63, title: "Hanging Pot", subtitle: "Pots", description: "A space-saving hanging planter ideal for balconies, verandas, and trailing plants.", price: 199, Image: img63 },
    //TOOLS
    { id: 64, title: "Garden Cutter", subtitle: "Garden Tools", description: "A garden cutter designed for trimming small stems and maintaining plants.", price: 149, Image: img64 },
    { id: 65, title: "Garden Fork", subtitle: "Garden Tools", description: "A useful gardening tool for loosening soil and mixing compost around plants.", price: 199, Image: img65 },
    { id: 66, title: "Gardening Gloves", subtitle: "Garden Tools", description: "Gardening gloves that help protect your hands while planting and weeding.", price: 99, Image: img66 },
    { id: 67, title: "Garden Hoe", subtitle: "Garden Tools", description: "A practical garden hoe for loosening soil and removing weeds from garden beds.", price: 249, Image: img67 },
    { id: 68, title: "Pruning Shears", subtitle: "Garden Tools", description: "Sharp pruning shears ideal for trimming branches and shaping plants.", price: 299, Image: img68 },
    { id: 69, title: "Garden Rake", subtitle: "Garden Tools", description: "A durable garden rake for collecting dry leaves and levelling loose soil.", price: 199, Image: img69 },
    { id: 70, title: "Soil Scoop", subtitle: "Garden Tools", description: "A convenient soil scoop for transferring potting soil and compost into planters.", price: 99, Image: img70 },
    { id: 72, title: "Garden Sprayer", subtitle: "Garden Tools", description: "A handy garden sprayer for applying water or suitable plant-care solutions.", price: 179, Image: img72 },
    { id: 74, title: "Watering Jug", subtitle: "Garden Tools", description: "A practical watering jug that helps water plants gently and evenly.", price: 199, Image: img74 },
    { id: 75, title: "Garden Weeder", subtitle: "Garden Tools", description: "A useful weeder for removing unwanted weeds and keeping garden beds clean.", price: 129, Image: img75 },
  ], [])
  // Save products for Admin Stock Management
  // ADMIN ADDED PRODUCTS
  const [adminProducts, setAdminProducts] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("productCatalog") || "[]"
      )
      const existingIds = new Set(collection.map(p => String(p.id)))
      return saved.filter(
        p => !existingIds.has(String(p.id))
      )
    } catch {
      return []
    }
  })
  // SAVE AND LOAD COMPLETE PRODUCT CATALOG
  useEffect(() => {
    const loadCatalog = () => {
      try {
        const deletedIds = JSON.parse(
          localStorage.getItem("deletedProductIds") || "[]"
        ).map(String)
        setDeletedProductIds(deletedIds)
        const saved = JSON.parse(
          localStorage.getItem("productCatalog") || "[]"
        )
        const existingIds = new Set(
          collection.map(p => String(p.id))
        )
        // Default products which are not deleted
        const activeDefaultProducts = collection.filter(
          p => !deletedIds.includes(String(p.id))
        )
        // Admin-added products which are not deleted
        const customProducts = saved.filter(
          p =>
            !existingIds.has(String(p.id)) &&
            !deletedIds.includes(String(p.id))
        )
        setAdminProducts(customProducts)
        const completeCatalog = [
          ...activeDefaultProducts,
          ...customProducts
        ]
        localStorage.setItem(
          "productCatalog",
          JSON.stringify(completeCatalog)
        )
      } catch (error) {
        console.error("Product loading error:", error)
      }
    }
    loadCatalog()
    //LOAD CATELOG ON EVENT (ADMIN)UPDATE PRODUCT AND LIST FILTER AND DELETED IDS
    window.addEventListener("productCatalogUpdated", loadCatalog)
    window.addEventListener("storage", loadCatalog)
    window.addEventListener("focus", loadCatalog)
    return () => {
      window.removeEventListener("productCatalogUpdated", loadCatalog)
      window.removeEventListener("storage", loadCatalog)
      window.removeEventListener("focus", loadCatalog)
    }
  }, [collection])
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [searchParams])
  // Load updated stock from Admin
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
  // TO RECEIVE A ADMIN REMOVED REMAINING ITEMS/PRODUCT
  const allProducts = [
    ...collection.filter(
      p => !deletedProductIds.includes(String(p.id))
    ),
    ...adminProducts
  ]
  // SEARCH AND CATEGORY FILTER
  const filtrProduct = allProducts.filter((p) => {
    const categoryMatch =
      Categories === "all" ||
      p.subtitle?.toLowerCase() === Categories.toLowerCase()
    const searchMatch =
      p.title?.toLowerCase().includes(Search.toLowerCase()) ||
      p.subtitle?.toLowerCase().includes(Search.toLowerCase())
    return categoryMatch && searchMatch
  })
  //IF LOGIN user specific whishlist
  const [wishlist, setWishlist] = useState(() => {
    const user = JSON.parse(
      localStorage.getItem("loggedInUser")
    )
    // Not logged in
    if (!user) {
      return []
    }
    // Get only this user's wishlist
    return JSON.parse(
      localStorage.getItem(`wishlist_${user.email}`)
    ) || []
  })
  //whish list removed
  const handleWishlist = (item) => {
    // Login check
    if (!loggedInUser) {
      toast.error("Please login to use Wishlist!")
      setTimeout(() => {
        navigate('/login')
      }, 1000)
      return
    }
    const wishlistKey =`wishlist_${loggedInUser.email}`
    const alreadyAdded = wishlist.some(
      (product) => product.id === item.id
    )
    // If already in wishlist -> REMOVE
    if (alreadyAdded) {
      const updatedWishlist = wishlist.filter(
        (product) => product.id !== item.id
      )
      setWishlist(updatedWishlist)
      localStorage.setItem(
        wishlistKey,
        JSON.stringify(updatedWishlist)
      )
      toast.info("Removed from Wishlist!")
      return
    }
    // If not in wishlist -> ADD
    const updatedWishlist = [
      ...wishlist,
      item
    ]
    setWishlist(updatedWishlist)
    localStorage.setItem(
      wishlistKey,
      JSON.stringify(updatedWishlist)
    )
    toast.success("Added to Wishlist...")
  }
  //add to cart
  const handleAddToCart = (item) => {
    if (!loggedInUser) {
      toast.error("Please login to Add to Cart!")
      setTimeout(() => {
        navigate("/login")
      }, 1000)
      return
    }
    const alreadyInCart = cartItems.some(
      (product) => product.id === item.id
    )
    const currentStock = stockData[item.id]
    if (currentStock !== undefined && Number(currentStock) <= 0) {
      toast.error("Out of Stock! You cannot purchase this product.")
      return
    }
    if (alreadyInCart) {
      toast.info("Already Added This Product!")
      return
    }
    addToCart(item)
    toast.success("Successfully Added to Cart! ")
  }
  //buy now
  const handleBuyNow = (item) => {
    if (!loggedInUser) {
      toast.error("Please login to Buy Now!")
      setTimeout(() => {
        navigate('/login')
      }, 1000)
      return
    }
    localStorage.setItem(
      `buyNow_${loggedInUser.email}`,
      JSON.stringify(item)
    )
    navigate('/checkout')
  }
  return (
    <>
      <style>{`
        .product {
          padding: 30px 0;
          background-color: #f8f9f5;
        }
        .card {
          height: 510px;
          width: 350px;
          align-items: center;
          border: 1px solid #ddd;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.10);
          transition: transform 0.3s ease;
          position: relative;
        }
        .card:hover {
          transform: translateY(-5px);
        }
        .card img {
          width: 100%;
          height: 240px;
          object-fit: contain;
          margin-top: 10px;
        }
        .button {
          display: flex;
          justify-content: center;
          gap: 10px;
          width: 100%;
          margin-top: 5px;
          flex-wrap: wrap;
        }
        .button1 {
          display: flex;
          gap: 10px;
          width: 65%;
          margin-top: auto;
          position: relative;
          left: 400px;
          bottom: 30px;
        }
        .btn {
          flex: 1;
          min-width: 100px;
          background-color: #11a941;
          color: white;
        }
        .search1 {
          width: 300px;
          height: 42px;
          padding: 10px;
          border: 1px solid #ccc;
          outline: none;
          font-size: 15px;
          position: relative;
          left: 6%;
          top: 10px;
        }
        .search1:focus {
          border-color: #11a941;
          box-shadow: 0 0 5px rgba(76, 140, 82, 0.2);
        }
        .wishlist-heart {
          position: absolute;
          top: 15px;
          right: 15px;
          font-size: 25px;
          color: #dc3545;
          cursor: pointer;
          z-index: 10;
          transition: 0.2s;
        }
        .wishlist-heart:hover {
          transform: scale(1.2);
        }
      `}</style>
      <section className='product'>
        <input type="search" placeholder='Search' className='search1' value={Search} onChange={(e) => setSearch(e.target.value)} />
        <div className='button1'>
          <button className='btn' onClick={() => setCategories("all")}>All</button>
          <button className='btn' onClick={() => setCategories("Indoorplant")}>Indoor Plant</button>
          <button className='btn' onClick={() => setCategories("Outdoorplant")}>Outdoor Plant</button>
          <button className='btn' onClick={() => setCategories("Flowerplant")}>Flower Plant</button>
          <button className='btn' onClick={() => setCategories("Pots")}>Pots</button>
          <button className='btn' onClick={() => setCategories("Garden Tools")}>Tools</button>
        </div>
        <div className='container'>
          <div className='row'>
            {
              filtrProduct.map((items) => (
                <div className='card col-12 col-sm-8 col-md-6 col-lg-4 my-5 mx-auto' key={items.id} >
                  <i className={wishlist.some((product) => product.id === items.id) ? "bi bi-heart-fill wishlist-heart" : "bi bi-heart wishlist-heart"} onClick={() => handleWishlist(items)}></i>
                  <img src={items.Image} alt={items.title} />
                  <h5 className='text-center'>{items.title}</h5>
                  <h6 className='text-center'>{items.subtitle}</h6>
                  <p className='text-center'>{items.description}</p>
                  <h6 className='text-center'>Price: ₹{items.price}</h6>
                  {stockData[items.id] !== undefined && (
                    <p className={Number(stockData[items.id]) === 0 ? "text-danger fw-bold" : "text-success fw-bold"}>  {Number(stockData[items.id]) === 0 ? "Out of Stock" : `Available Stock: ${stockData[items.id]}`}</p>
                  )}
                  <div className='button'>
                    <button className='btn' onClick={() => handleAddToCart(items)}>Add To Cart</button>
                    <button className='btn' disabled={stockData[items.id] !== undefined && Number(stockData[items.id]) <= 0} onClick={() => handleBuyNow(items)}>Buy Now</button>                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </section>
    </>
  )
}

export default Product
