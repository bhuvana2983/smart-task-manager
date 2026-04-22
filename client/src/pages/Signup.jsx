import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!name || !email || !password) return alert("Fill all fields");

    await axios.post("http://localhost:5000/api/auth/signup", {
      name,
      email,
      password,
    });

    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-600">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl w-[350px]">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          ✨ Create Account
        </h2>

        <input
          className="w-full mb-3 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full mb-3 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full mb-4 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleSignup}
          className="w-full bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700 transition"
        >
          Signup
        </button>

        <p
          className="text-center mt-4 text-sm text-purple-600 cursor-pointer"
          onClick={() => (window.location.href = "/")}
        >
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}