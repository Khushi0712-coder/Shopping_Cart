import React, { useEffect, useState } from "react";
import Product from "../components/Product";
import Loader from "../components/Loader";

// import images from your src/assets folder
import img1 from "../assets/1st.jpeg";
import img2 from "../assets/2nd.jpeg";
import imgGift from "../assets/giftbox.jpeg";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const [active, setActive] = useState(0);

  const categories = ["All", "saffron", "gifts", "premium", "groceries"];

  // MANUAL PRODUCTS — using your images
  const manualProducts = [
    {
      id: 101,
      title: "Exclusive Collection 10G",
      description: "Ultra-premium exclusive Kishtwar saffron collection",
      price: 8999,
      oldPrice: 0,
      category: "saffron",
      tag: "EXCLUSIVE",
      thumbnail: img1,
      rating: 5,
      reviews: 88,
    },
    {
      id: 102,
      title: "Exclusive Collection 5G",
      description: "Hand-picked premium saffron in 5G box",
      price: 4999,
      oldPrice: 0,
      category: "saffron",
      tag: "EXCLUSIVE",
      thumbnail: img2,
      rating: 4.8,
      reviews: 75,
    },
    {
      id: 103,
      title: "Gift Box 3G",
      description: "Special saffron gift box for your loved ones",
      price: 4000,
      oldPrice: 0,
      category: "gifts",
      tag: "GIFT",
      thumbnail: imgGift,
      rating: 4.7,
      reviews: 99,
    },
    {
      id: 104,
      title: "Premium Box 2G",
      description: "Finest premium saffron with authentic aroma",
      price: 950,
      oldPrice: 0,
      category: "premium",
      tag: "PREMIUM",
      thumbnail: img1,
      rating: 4.6,
      reviews: 33,
    },
    {
      id: 105,
      title: "Premium Gift Box",
      description: "Pure saffron strands in a premium pack",
      price: 3500,
      oldPrice: 0,
      category: "gifts",
      tag: "PREMIUM",
      thumbnail: img2,
      rating: 4.8,
      reviews: 22,
    },
    {
      id: 106,
      title: "Premium Gift Box (Alt)",
      description: "Elegant saffron box for gifting",
      price: 3500,
      oldPrice: 0,
      category: "gifts",
      tag: "GIFT",
      thumbnail: imgGift,
      rating: 4.5,
      reviews: 18,
    },
  ];

  // LOAD manual products (no API)
  useEffect(() => {
    setLoading(true);
    setProducts(manualProducts);
    setFilteredProducts(manualProducts);
    setLoading(false);
  }, []);

  const handleClick = (cat, index) => {
    setCategory(cat);
    setActive(index);

    if (cat === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === cat));
    }
  };

  if (loading) return <Loader />;

  return (
    <section className="min-h-screen w-full">
      <div className="container p-5 mx-auto">
        {/* category buttons */}
        <div className="flex gap-5 items-center justify-start overflow-x-scroll mb-10">
          {categories.map((cat, index) => (
            <button
              key={cat}
              className={`border px-4 py-1 rounded-lg min-w-fit ${
                index === active ? "bg-green-500 text-white" : ""
              }`}
              onClick={() => handleClick(cat, index)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* products grid */}
        <div className="flex flex-wrap -m-4">
          {filteredProducts.map((product) => (
            <Product key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
