import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const ProductEditForm = () => {
  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    const fetchProductDetails = async () => {
      const apiResponse = await fetch(
        `http://localhost:3000/api/product/fetch-product/${params.id}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        }
      );
      const result = await apiResponse.json();
      if (result.success) {
        setFormData({
          title: result.product.title,
          description: result.product.description,
          image: result.product.image,
          category: result.product.category,
          price: result.product.price,
        });
      }
    };
    fetchProductDetails();
  }, []);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
    price: "",
  });
  const [loading, setLoading] = useState(false);
  console.log(loading);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:3000/api/product/update/${params.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      const result = await response.json();
      if (result.success) {
        navigate("/admin/dashboard");
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error("Error creating product:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="container mx-auto max-w-xl bg-white p-8 shadow-xl rounded-xl">
        <h1 className="text-3xl font-semibold mb-6 text-center text-gray-800">
          Edit Product
        </h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          {[
            { label: "Title", name: "title", type: "text" },
            { label: "Description", name: "description", type: "textarea" },
            { label: "Image URL", name: "image", type: "text" },
            { label: "Category", name: "category", type: "text" },
            { label: "Price", name: "price", type: "number" },
          ].map(({ label, name, type }) => (
            <div key={name}>
              <label className="block text-gray-700 font-medium mb-1">
                {label}
              </label>
              {type === "textarea" ? (
                <textarea
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                ></textarea>
              ) : (
                <input
                  type={type}
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              )}
            </div>
          ))}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ProductEditForm;
