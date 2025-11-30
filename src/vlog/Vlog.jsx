// src/pages/Blog.jsx
import React, { useEffect, useState } from "react";

function Vlog() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    // Replace with your API
    fetch("https://retoolapi.dev/995Ak8/data")
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-green-700 mb-6">Wildlife Blogs</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <div
            key={blog.ID}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">{blog.Title}</h2>
            <p className="text-gray-700">{blog.Description}</p>
            <p className="text-sm text-gray-500 mt-2">
              Author: {blog.Author || "Government"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Vlog;
