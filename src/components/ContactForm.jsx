/* eslint-disable no-unused-vars */
import { useState } from "react";
import axios from "axios";

const ContactForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      alert("Please fill in Name, Email, and Phone.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      alert("Please enter a valid email.");
      return;
    }

    try {
      const res = await axios.post("https://contact-management-backend-1-i5dr.onrender.com/api/contacts", form);
      onAdd(res.data.data);
      setForm({ name: "", email: "", phone: "", message: "" });
      alert("Contact added successfully");
    } 
    catch (err) {
      alert("Failed to submit the form.");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>Add Contact</h2>

      <input
        name="name"
        placeholder="Name *"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Email *"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="phone"
        placeholder="Phone *"
        value={form.phone}
        onChange={handleChange}
        required
      />

      <textarea
        name="message"
        placeholder="Message (optional)"
        value={form.message}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
};

export default ContactForm;