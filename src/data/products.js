const products = [
  // Shoes (10 items)
  {
    id: 1,
    name: "Men's Running Sneakers",
    category: "shoes",
    gender: "men",
    price: 120,
    description:
      "Lightweight and breathable running shoes built for speed and comfort during workouts or casual runs.",
    image:
      "https://www.verywellfit.com/thmb/iIRF3sh1XcUObqJCZYNjXBddQhw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/vwt-running-shoes-aug-23-test-saucony-kinvara-14-billy-pennant-11-343fa6865d07446d968c6a3e279d4ada.jpeg",
  },
  {
    id: 2,
    name: "Women's High Heels",
    category: "shoes",
    gender: "women",
    price: 150,
    description:
      "Elegant high heels designed for formal occasions, offering style and sophistication.",
    image:
      "https://i5.walmartimages.com/seo/eczipvz-Womens-Shoes-High-Heels-for-Women-Women-Sandals-Peep-Open-Toe-Ankle-Strap-Slingback-Block-High-Heel-Dress-Shoes-Matte-Classic-Black_c6bb1216-bdd3-406c-b487-9cb97dd6e311.c2e0b8fa53d3d64637bf4fda54b1aa37.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
  },
  {
    id: 3,
    name: "Men's Leather Boots",
    category: "shoes",
    gender: "men",
    price: 180,
    description:
      "Durable leather boots ideal for both rugged outdoor wear and stylish everyday use.",
    image: "https://m.media-amazon.com/images/I/71Cwt+R7cTL._AC_SL1500_.jpg",
  },
  {
    id: 4,
    name: "Women's Sports Shoes",
    category: "shoes",
    gender: "women",
    price: 95,
    description:
      "Comfortable and flexible sports shoes made for gym workouts and casual wear.",
    image:
      "https://i5.walmartimages.com/asr/ae8d8b82-f4d0-46f8-8113-9090fd65f165.e802a6e8432be1021c9c1699f9923922.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
  },
  {
    id: 5,
    name: "Men's Casual Loafers",
    category: "shoes",
    gender: "men",
    price: 110,
    description:
      "Stylish and versatile loafers crafted for comfort and casual elegance.",
    image:
      "https://fausto.in/cdn/shop/files/FSTFOSMC-2097TAN_400x.jpg?v=1727689854",
  },
  {
    id: 6,
    name: "Women's Sandals",
    category: "shoes",
    gender: "women",
    price: 65,
    description:
      "Lightweight sandals perfect for summer outings, made with soft straps and comfortable soles.",
    image:
      "https://i5.walmartimages.com/seo/Sandals-Women-Women-S-Fashion-Summer-Large-Size-Pure-Color-Buckle-Flat-Casual-Sandals-Womens-Sandals-Pu-Flock-Black-40_964e9f2c-66ac-4d30-9050-d475b68eb5b3.7248c9fd99bf8ef9fa3aabcaac3dfd34.jpeg",
  },
  {
    id: 7,
    name: "Unisex Skate Shoes",
    category: "shoes",
    gender: "unisex",
    price: 85,
    description:
      "Durable skate shoes with cushioned soles and grip for skating or everyday wear.",
    image:
      "https://m.media-amazon.com/images/I/71ErFXBJcFL._AC_UF894,1000_QL80_.jpg",
  },
  {
    id: 8,
    name: "Men's Dress Shoes",
    category: "shoes",
    gender: "men",
    price: 140,
    description:
      "Classic formal shoes made from polished leather, perfect for office and events.",
    image:
      "https://cdn.shopify.com/s/files/1/0112/8595/4624/products/Plymouth_Barker_19567_8dd22556-c58e-4449-b874-a24025382a92_1024x600@2x.jpg?v=1575361544",
  },
  {
    id: 9,
    name: "Women's Ballet Flats",
    category: "shoes",
    gender: "women",
    price: 75,
    description:
      "Soft, stylish ballet flats offering everyday comfort and easy slip-on design.",
    image:
      "https://i5.walmartimages.com/seo/TOWED22-Women-s-Flats-Women-s-Pointed-Toe-Ballet-Flat-Elastic-Cross-Strap-Comfortable-Flats-Shoes-Slip-On-Casual-Dress-Shoes-Black_a1fc7da3-7353-4f34-bb36-b6281e639336.27c0a8995ed3279fa7a822af4ea1a5ff.jpeg",
  },
  {
    id: 10,
    name: "Men's Hiking Boots",
    category: "shoes",
    gender: "men",
    price: 200,
    description:
      "Rugged hiking boots designed for all terrains, providing grip and ankle support.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu8PMsexZD-Dla3pBFlIxVJpvxoQ-NzKICzQ&s",
  },

  // Clothes (10 items)
  {
    id: 11,
    name: "Men's Cotton T-Shirt",
    category: "clothes",
    gender: "men",
    price: 25,
    description:
      "Soft cotton t-shirt perfect for everyday wear and breathable comfort.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi2T6DTB13IU5ShkPsE82Xuy1IJDszvHhKtQ&s",
  },
  {
    id: 12,
    name: "Women's Denim Jacket",
    category: "clothes",
    gender: "women",
    price: 90,
    description:
      "Trendy denim jacket with a classic cut and durable fabric for all seasons.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqqiLKnGdVzfkJmJen0YGziNdzTOXXL9HGBA&s",
  },
  {
    id: 13,
    name: "Men's Formal Shirt",
    category: "clothes",
    gender: "men",
    price: 45,
    description:
      "Elegant button-up shirt perfect for business meetings or formal events.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2023/12/368338078/TT/WR/RB/32968154/men-formal-shirt-500x500.webp",
  },
  {
    id: 14,
    name: "Women's Summer Dress",
    category: "clothes",
    gender: "women",
    price: 60,
    description:
      "Light and flowy dress with a floral pattern, ideal for summer outings.",
    image: "https://m.media-amazon.com/images/I/81j17qZnQrL._AC_UY1000_.jpg",
  },
  {
    id: 15,
    name: "Men's Jeans",
    category: "clothes",
    gender: "men",
    price: 55,
    description:
      "Classic blue jeans with a regular fit, durable fabric and stylish finish.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDyWvuya3W6_Gie4_cd2rEd8UHn2JeK2KeWQ&s",
  },
  {
    id: 16,
    name: "Women's Hoodie",
    category: "clothes",
    gender: "women",
    price: 40,
    description:
      "Soft fleece hoodie for warmth and comfort, perfect for lounging or workouts.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9sUL7_BW3opKzSi_b0GsTFuPO6qrl_4MYuw&s",
  },
  {
    id: 17,
    name: "Men's Winter Coat",
    category: "clothes",
    gender: "men",
    price: 120,
    description:
      "Warm and stylish winter coat designed to keep you cozy in cold weather.",
    image:
      "https://i.pinimg.com/736x/49/2a/2c/492a2ca9d255f1056f5cbc6cfdf0d2ab.jpg",
  },
  {
    id: 18,
    name: "Women's Leggings",
    category: "clothes",
    gender: "women",
    price: 30,
    description:
      "Stretchy leggings made with soft fabric, ideal for yoga or casual wear.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrj631tQiQ00l7IGiWtX1wp7kP91c10eL-dg&s",
  },
  {
    id: 19,
    name: "Unisex Sweatshirt",
    category: "clothes",
    gender: "unisex",
    price: 35,
    description:
      "Cozy sweatshirt with a unisex fit, perfect for layering and everyday comfort.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrjN7XPck1sUUsVnU2YNchAurDmK3GgqvP0w&s",
  },
  {
    id: 20,
    name: "Men's Shorts",
    category: "clothes",
    gender: "men",
    price: 28,
    description:
      "Lightweight cotton shorts designed for casual comfort and breathability.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC6qx7XyDLyI7BijkGv1eM6NTkjKTkiBJGpw&s",
  },

  // Eyeglass (10 items)
  {
    id: 21,
    name: "Men's Aviator Sunglasses",
    category: "eyeglass",
    gender: "men",
    price: 70,
    description:
      "Stylish aviator sunglasses offering UV protection and a timeless metal frame design.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6Fj2ScV5ymwUKpS9ikQF-324eAkGcCEvytg&s",
  },
  {
    id: 22,
    name: "Women's Cat-Eye Glasses",
    category: "eyeglass",
    gender: "women",
    price: 80,
    description:
      "Fashionable cat-eye frames made for elegance and lightweight comfort.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVKca7yjqD6pEdKVq11n8aChD6BQ6Fyv5Maw&s",
  },
  {
    id: 23,
    name: "Men's Rectangular Frames",
    category: "eyeglass",
    gender: "men",
    price: 95,
    description:
      "Classic rectangular eyeglass frames offering durability and professional style.",
    image:
      "https://assets2.glassesdirect.com/cdn-record-files/dressedon/b828b08a-daaa-4391-8d1e-b1d200c119bd/0QD1049__GUMT1__SHOOT__om4.png?impolicy=GD_Resize_New&q=85&im=Resize,width%3D500,height%3D600,aspect%3Dfill%3BUnsharpMask,sigma%3D1.0,gain%3D1.0",
  },
  {
    id: 24,
    name: "Women's Round Sunglasses",
    category: "eyeglass",
    gender: "women",
    price: 65,
    description:
      "Chic round sunglasses with UV400 protection and vintage-inspired design.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRplvLMa8eCelPhJO0sEtNevkBY5dnJvYTfdA&s",
  },
  {
    id: 25,
    name: "Unisex Sports Glasses",
    category: "eyeglass",
    gender: "unisex",
    price: 110,
    description:
      "Durable and anti-fog sports glasses ideal for cycling, running, and outdoor activities.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL_Ugnc6VUn7Vi24EpIlP2VnUHn-mmCV0WYw&s",
  },
  {
    id: 26,
    name: "Men's Wayfarer Sunglasses",
    category: "eyeglass",
    gender: "men",
    price: 85,
    description:
      "Classic wayfarer sunglasses that combine modern design with UV protection.",
    image:
      "https://www.eyeons.com/images/catalog/category-banner/768/men-wayfarer-sunglasses-cat-1.jpg",
  },
  {
    id: 27,
    name: "Women's Designer Frames",
    category: "eyeglass",
    gender: "women",
    price: 150,
    description:
      "Luxury designer frames with premium materials for an elegant look.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyuX0IfxmXy5GeVzjw_fTClz-WORcMUkYK0g&s",
  },
  {
    id: 28,
    name: "Men's Blue Light Glasses",
    category: "eyeglass",
    gender: "men",
    price: 60,
    description:
      "Protective blue-light filtering glasses designed to reduce eye strain from screens.",
    image:
      "https://barnerbrand.com/cdn/shop/collections/collection-bluelight-glasses-men_grande.jpg?v=1715943266",
  },
  {
    id: 29,
    name: "Women's Vintage Glasses",
    category: "eyeglass",
    gender: "women",
    price: 75,
    description:
      "Retro-style glasses inspired by classic vintage fashion with a lightweight frame.",
    image: "https://m.media-amazon.com/images/I/81NozxlchOL._AC_UY1000_.jpg",
  },
  {
    id: 30,
    name: "Unisex Polarized Sunglasses",
    category: "eyeglass",
    gender: "unisex",
    price: 100,
    description:
      "Polarized sunglasses with anti-glare lenses, suitable for both men and women.",
    image:
      "https://caribbeansuneyewear.com/cdn/shop/articles/Are_Polarized_Sunglasses_Worth_it_1200x.png?v=1652117403",
  },
];

export default products;
