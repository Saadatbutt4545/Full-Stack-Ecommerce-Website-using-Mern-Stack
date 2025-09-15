import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { authFailure, authStart, authSuccess } from "../store/authSlice";

const AdminLogin = () => {
  const { loading, error, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (user !== null && user.admin) {
      navigate("/admin/dashboard");
    }
  }, []);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    dispatch(authStart());
    try {
      const apiResponse = await fetch(
        "http://localhost:3000/api/admin/signin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
          credentials: "include",
        }
      );

      const result = await apiResponse.json();
      if (result.success) {
        dispatch(authSuccess(result.user));
        setFormData({ email: "", password: "" });
        navigate("/admin/dashboard");
      } else {
        dispatch(authFailure(result.message));
      }
    } catch (error) {
      console.error(error);
      dispatch(authFailure(error.message));
    }
  };

  return (
    <section className="min-h-[90vh] bg-blue-400 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="w-[500px] bg-white p-8">
        <h3 className="text-3xl font-semibold mb-4">Admin Login</h3>
        <div className="flex flex-col gap-6">
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Email"
            className="border border-[#ccc] p-4 w-full focus:outline-[#FBA931]"
            onChange={handleChange}
            value={formData.email}
          />
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Password"
            className="border border-[#ccc] p-4 w-full focus:outline-[#FBA931]"
            onChange={handleChange}
            value={formData.password}
          />
        </div>
        <p className="text-red-500 text-center mt-2">{error && error}</p>
        <button
          disabled={loading}
          type="submit"
          className="w-full bg-[#FBA931] text-white p-4 mt-4 text-lg rounded-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer hover:bg-[#FBA931]/90 transition-all duration-300"
        >
          {loading ? "Signing In..." : "Continue"}
        </button>
        <p className="mt-4 text-sm">
          {"Don't have an account? "}
          <Link
            className="font-semibold text-[#FBA931] hover:underline"
            to="/signup"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </section>
  );
};

export default AdminLogin;
