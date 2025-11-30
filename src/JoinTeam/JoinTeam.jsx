// src/pages/JoinTeam.jsx
import React, { useState } from "react";

function JoinTeam() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    idNumber: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", form);
    alert("Thank you for joining!"); // Replace with API POST if available
    setForm({ name: "", email: "", phone: "", country: "", idNumber: "" });
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-green-700 mb-6">Join Our Team</h1>
      <form
        className="bg-white shadow p-6 rounded-lg flex flex-col gap-4"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="country"
          placeholder="Country"
          value={form.country}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="idNumber"
          placeholder="ID Number (Adhaar/Other)"
          value={form.idNumber}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 transition"
        >
          Join Now
        </button>
      </form>
    </div>
  );
}

export default JoinTeam;
