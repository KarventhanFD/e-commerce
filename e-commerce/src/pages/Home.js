import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { useState, useRef, useEffect } from "react";

// ✅ Import assets
import dress1 from "../assets/dress1.jpg";
import dress2 from "../assets/dress2.jpg";
import dress3 from "../assets/dress3.jpg";
import dress4 from "../assets/dress4.jpeg";
import dress5 from "../assets/dress5.jpeg";
import dress6 from "../assets/dress6.jpeg";

// ✅ Product data
const latest = [
  { id: 1, name: "Dress 1", price: 499, image: dress1 },
  { id: 2, name: "Dress 2", price: 799, image: dress2 },
  { id: 3, name: "Dress 3", price: 999, image: dress3 },
  { id: 4, name: "Dress 4", price: 1099, image: dress4 },
  { id: 5, name: "Dress 5", price: 1199, image: dress5 },
  { id: 6, name: "Dress 6", price: 1299, image: dress6 },
];

const trending = [
  { id: 7, name: "Trending 1", price: 899, image: dress4 },
  { id: 8, name: "Trending 2", price: 699, image: dress5 },
  { id: 9, name: "Trending 3", price: 1199, image: dress6 },
];

const offers = [
  { id: 10, name: "Offer 1", price: 299, originalPrice: 599, image: dress1 },
  { id: 11, name: "Offer 2", price: 399, originalPrice: 999, image: dress3 },
];

// ✅ Horizontal Slider Component
const HorizontalSlider = ({ items, addToCart }) => {
  const scrollRef = useRef(null);
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (container.scrollWidth > container.clientWidth) {
      setShowButtons(true);
    } else {
      setShowButtons(false);
    }
  }, [items]);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {showButtons && (
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10"
        >
          ◀
        </button>
      )}

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-hidden scroll-smooth"
      >
        {items.map((p) => (
          <div key={p.id} className="flex-shrink-0 w-64 sm:w-48 md:w-56 lg:w-64">
            <ProductCard product={p} addToCart={addToCart} />
          </div>
        ))}
      </div>

      {showButtons && (
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10"
        >
          ▶
        </button>
      )}
    </div>
  );
};

const Home = ({ cart, setCart }) => {
  const [popup, setPopup] = useState("");

  const addToCart = (product) => {
    setCart([...cart, { ...product, qty: 1 }]);
    setPopup("Added to cart!");
    setTimeout(() => setPopup(""), 1500);
  };

  return (
    <>
      <Navbar cart={cart} />

      {/* ✅ Latest Collection */}
      <section className="p-6">
        <h2 className="text-2xl font-bold mb-4">Latest Collection</h2>
        <HorizontalSlider items={latest} addToCart={addToCart} />
      </section>

      {/* ✅ Trending */}
      <section className="p-6 bg-gray-50">
        <h2 className="text-2xl font-bold mb-4">On Trending</h2>
        <HorizontalSlider items={trending} addToCart={addToCart} />
      </section>

      {/* ✅ Special Offers */}
      <section className="p-6">
        <h2 className="text-2xl font-bold mb-4 text-red-600">Special Offers</h2>
        <HorizontalSlider items={offers} addToCart={addToCart} />
      </section>

      {/* ✅ Popup */}
      {popup && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow">
          {popup}
        </div>
      )}
    </>
  );
};

export default Home;
