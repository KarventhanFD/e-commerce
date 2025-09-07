import Navbar from "../components/Navbar";
import { useState, useMemo } from "react";
import { jsPDF } from "jspdf";
import { useNavigate } from "react-router-dom";

const Cart = ({ cart, setCart }) => {
  const [popup, setPopup] = useState("");
  const navigate = useNavigate();
  const backToHome = () => {
    navigate("/home");
  }
  // ✅ Calculate cart total dynamically
  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }, [cart]);

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
    setPopup("Removed item!");
    setTimeout(() => setPopup(""), 1500);
  };

  // ✅ Generate PDF receipt
  const generateReceipt = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("🛒 My Store - Receipt", 20, 20);

    doc.setFontSize(12);
    let y = 40;

    cart.forEach((item, index) => {
      doc.text(
        `${index + 1}. ${item.name} - ₹${item.price} x ${item.qty} = ₹${
          item.price * item.qty
        }`,
        20,
        y
      );
      y += 10;
    });

    doc.text(`---------------------------------------`, 20, y);
    y += 10;
    doc.text(`Total: ₹${total}`, 20, y);
    y += 20;

    doc.setFontSize(14);
    doc.text("✅ Thanks for shopping in my store!", 20, y);
    y += 10;
    doc.text("✨ Have a good day!", 20, y);

    doc.save("receipt.pdf");
  };

  return (
    <>
      <Navbar cart={cart} />
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
        {cart.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-white border rounded-lg shadow-sm p-4 hover:shadow-md transition"
                >
                  {/* Product Image */}
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg border"
                    />
                    <div>
                      <h2 className="font-semibold text-lg text-gray-800">
                        {item.name}
                      </h2>
                      <p className="text-sm text-gray-500">
                        ₹{item.price} × {item.qty} ={" "}
                        <span className="font-semibold text-gray-800">
                          ₹{item.price * item.qty}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-lg"
                    >
                      -
                    </button>
                    <span className="font-medium">{item.qty}</span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-lg"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-3 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* ✅ Cart Summary */}
            <div className="mt-6 flex justify-between items-center border-t pt-4">
              <h2 className="text-xl font-bold">Total: ₹{total}</h2>
              <div className="flex gap-3">
                          <button
                  onClick={generateReceipt}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow"
                >
                  Print Receipt (PDF)
                </button>
                <button
                  onClick={() => {
                    setCart([]);
                    setPopup("Order placed!");
                    setTimeout(() => setPopup(""), 1500);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
                  >
                    Buy Now
                  </button>
                  </div>
                </div>
                </>
              )}
              </div>
              <div className="flex justify-center mt-6">
              <button
                onClick={backToHome}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow"
              >
                Add More Items
              </button>
              </div>

              {/* Popup Notification */}
      {popup && (
        <div className="fixed top-20 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce z-50">
          {popup}
        </div>
      )}
    </>
  );
};

export default Cart;
