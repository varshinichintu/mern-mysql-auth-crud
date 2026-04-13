import { useState } from "react";
import axios from "../api/axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) return toast.error("Enter email");

    try {
      const res = await axios.post("/auth/forgot-password", { email });

      toast.success("Token generated");

      navigate("/reset-password", {
        state: { token: res.data.token },
      });
    } catch (err) {
      toast.error(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center 
    bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-800">

      <form className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl text-white w-80 border border-white/30">
        <h2 className="text-2xl mb-4 text-center">
          Forgot Password 💙
        </h2>

        <input
          type="email"
          placeholder="Enter email"
          className="w-full p-2 mb-4 rounded bg-white/30 text-white placeholder-white"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="w-full bg-white text-blue-700 py-2 rounded">
          Send
        </button>

        <p className="text-center mt-4">
          <Link to="/">Back</Link>
        </p>
      </form>
    </div>
  );
}