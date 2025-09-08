import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
  e.preventDefault();

  const res = await fetch("https://urbanaura.kesug.com/api/signup.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (data.success) {
    alert("Signup successful!");
    navigate("/");
  } else {
    alert(data.message);
  }
};


  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSignup} className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4">Signup</h2>
        <input type="email" placeholder="Email" className="w-full mb-2 p-2 border rounded"
          value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="w-full mb-2 p-2 border rounded"
          value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="w-full bg-orange-500 text-white py-2 rounded">Signup</button>
        <p className="mt-2 text-sm">Already have an account? <Link to="/" className="text-orange-500">Login</Link></p>
      </form>
    </div>
  );
};

export default Signup;
