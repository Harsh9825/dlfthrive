import React, { useState } from "react";
import "./Form.css";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    city: "",
    location: "",
    enquiry_from: "Home Page",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage("");

    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      tempErrors.phone = "Phone number must be 10 digits";
    }
    if (!formData.company.trim()) tempErrors.company = "Company is required";
    if (!formData.city) tempErrors.city = "City is required";
    if (!formData.location) tempErrors.location = "Location is required";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    try {
      const response = await fetch("https://api.dlfthrive.com/apis/home-enquiry-api.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
      );

      if (!response.ok) throw new Error("Failed to submit");

      const data = await response.json();
      console.log("Submitted data:", data);

      setSuccessMessage("Form submitted successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        city: "",
        location: "",
        enquiry_from: "Home Page",
      });
    } catch (error) {
      setErrors({ submit: "Network error. Please try again later." });
      console.error(error);
    }
  };

  return (
    <div className="form_section" id="form">
      <div className="wthsubs">
        <h4>Register for a</h4>
        <h2>Thriving Experience</h2>
      </div>
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="custom_row">

          <div className="inpur_group">
            <label htmlFor="name"> Name<span> *</span> </label>
            <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Name*" className={errors.name ? "input-error" : ""} />
            {errors.name && <div className="error">{errors.name}</div>}
          </div>

          <div className="inpur_group">
            <label htmlFor="phone"> Phone Number<span> *</span> </label>
            <input id="phone" name="phone" type="text" value={formData.phone} onChange={handleChange} placeholder="Phone Number*" className={errors.phone ? "input-error" : ""} />
            {errors.phone && <div className="error">{errors.phone}</div>}
          </div>

          <div className="inpur_group">
            <label htmlFor="email"> Email<span> *</span> </label>
            <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email*" className={errors.email ? "input-error" : ""} />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>

          <div className="inpur_group">
            <label htmlFor="company"> Company<span> *</span> </label>
            <input id="company" name="company" type="text" value={formData.company} onChange={handleChange} placeholder="Company*" className={errors.company ? "input-error" : ""} />
            {errors.company && <div className="error">{errors.company}</div>}
          </div>

          <div className="inpur_group">
            <label htmlFor="city"> City<span> *</span> </label>
            <select id="city" name="city" value={formData.city} onChange={handleChange} className={errors.city ? "input-error" : ""} >
              <option value="">Select City</option>
              <option value="Gurugram">Gurugram, Haryana</option>
              <option value="Chennai">Chennai, Tamil Nadu</option>
              <option value="New Delhi">New Delhi</option>
            </select>
            {errors.city && <div className="error">{errors.city}</div>}
          </div>

          <div className="inpur_group">
            <label htmlFor="location"> Location<span> *</span> </label>
            <select id="location" name="location" value={formData.location} onChange={handleChange} className={errors.location ? "input-error" : ""} >
              <option value="">Select Location</option>
              <option>DLF Cyberpark, Gurugram</option>
              <option>DLF Downtown, Gurugram</option>
              <option>DLF Square, Gurugram</option>
              <option>DLF Epitome, Gurugram</option>
              <option>DLF One Horizon, Gurugram</option>
              <option>DLF Cybercity, Gurugram</option>
              <option>DLF Infinity Towers, Gurugram</option>
              <option>DLF Cybercity, Chennai</option>
              <option>Non DLF</option>
              <option>Others</option>
              <option>Jangpura</option>
            </select>
            {errors.location && <div className="error">{errors.location}</div>}
          </div>

          <div className="form_btn">
            <button type="submit">Start Now</button>
          </div>

          {successMessage && <div className="success">{successMessage}</div>}
          {errors.submit && <div className="error">{errors.submit}</div>}
        </div>
      </form>
    </div>
  );
};

export default Form;
