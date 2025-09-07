import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import "./App.css";

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [cart, setCart] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setIsAuth={setIsAuth} />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/home"
          element={isAuth ? <Home cart={cart} setCart={setCart} /> : <Navigate to="/" />}
        />
        <Route
          path="/cart"
          element={isAuth ? <Cart cart={cart} setCart={setCart} /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
