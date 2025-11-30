// src/pages/Contact.jsx
import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Submitted", form);
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-green-700 mb-6">Contact Us</h1>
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
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          className="border p-2 rounded"
          rows="5"
          required
        />
        <button
          type="submit"
          className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 transition"
        >
          Send Message
        </button>
      </form>

      {/* Optional FAQ */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold text-green-700 mb-4">
          Frequently Asked Questions
        </h2>
        <div className="space-y-2">
          <div className="p-4 border rounded hover:shadow transition">
            <h3 className="font-medium">How can I volunteer?</h3>
            <p>Fill out the Join Team form with your details and submit.</p>
          </div>
          <div className="p-4 border rounded hover:shadow transition">
            <h3 className="font-medium">How can I report an animal in danger?</h3>
            <p>Use the Programs page to submit a report or contact local authorities.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
