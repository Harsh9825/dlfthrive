import React from 'react'
import { useState } from 'react';
import './Gurugram.css'
import { Outlet } from 'react-router-dom'

function Gurugram() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    location: "",
    company: "",
    emp: "",
    designation: "",
    remark: "",
    city_from: "Gurugram", // default value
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
    if (!formData.contact.trim()) tempErrors.contact = "Contact is required";
    if (!formData.email.trim()) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Email is invalid";
    if (!formData.location.trim()) tempErrors.location = "Location is required";
    if (!formData.company.trim()) tempErrors.company = "Company is required";
    if (!formData.emp.trim()) tempErrors.emp = "Number of employees is required";
    if (!formData.designation.trim()) tempErrors.designation = "Designation is required";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    try {
      const apiData = {
        name: formData.name,
        email: formData.email,
        phone: formData.contact,
        location: formData.location,
        no_of_employee: formData.emp,
        designation: formData.designation,
        company: formData.company,
        remark: formData.remark,
        city_from: formData.city_from,
      };

      const response = await fetch(
        "https://api.dlfthrive.com/apis/city-enquire-api.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(apiData),
        }
      );

      if (!response.ok) throw new Error("Failed to submit");

      const data = await response.json();
      console.log("Submitted data:", data);

      setSuccessMessage("Form submitted successfully!");
      setFormData({
        name: "",
        contact: "",
        email: "",
        location: "",
        company: "",
        emp: "",
        designation: "",
        remark: "",
        city_from: "Chennai",
      });
    } catch (error) {
      setErrors({ submit: "Network error. Please try again later." });
      console.error(error);
    }
  };

  return (
    <div>
      <div className='guru-landing'>
        <form onSubmit={handleSubmit} className="guru-form">
          <div className='custom_rows'>
            <div className='inpur_groups'>
              <label>Name<span> *</span></label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} />
              {errors.name && <p className="error">{errors.name}</p>}
            </div>

            <div className='inpur_groups'>
              <label>Contact Number<span> *</span></label>
              <input type="text" name="contact" value={formData.contact} onChange={handleChange} />
              {errors.contact && <p className="error">{errors.contact}</p>}
            </div>

            <div className='inpur_groups'>
              <label>Email<span> *</span></label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} />
              {errors.email && <p className="error">{errors.email}</p>}
            </div>

            <div className='inpur_groups'>
              <label>Location</label>
              <select name="location" value={formData.location} onChange={handleChange}>
                <option value="">Select options</option>
                <option>DLF Cybercity, Chennai</option>
                <option>Others</option>
              </select>
              {errors.location && <p className="error">{errors.location}</p>}
            </div>

            <div className='inpur_groups full'>
              <label>Company Name</label>
              <input type="text" name="company" value={formData.company} onChange={handleChange} />
              {errors.company && <p className="error">{errors.company}</p>}
            </div>

            <div className='inpur_groups' id='no-emp'>
              <label>No. of Employees<span> *</span></label>
              <select name="emp" value={formData.emp} onChange={handleChange}>
                <option value=''>Select Number</option>
                <option value='0-50'>0-50</option>
                <option value='51-100'>51-100</option>
                <option value='101-250'>101-250</option>
                <option value='251-500'>251-500</option>
                <option value='500-1000'>500-1000</option>
                <option value='1000+'>1000+</option>
              </select>
              {errors.emp && <p className="error">{errors.emp}</p>}
            </div>

            <div className='inpur_groups'>
              <label>Your Designation</label>
              <input type='text' name="designation" value={formData.designation} onChange={handleChange} />
              {errors.designation && <p className="error">{errors.designation}</p>}
            </div>

            <div className='inpur_groups full'>
              <label>Remarks (if any)</label>
              <textarea name="remark" value={formData.remark} onChange={handleChange} />
            </div>

            <div className='accept_con'>
              <input type='checkbox' required />
              <label>I accept the Terms & Conditions</label>
            </div>

            {errors.submit && <p className="error">{errors.submit}</p>}
            {successMessage && <p className="success">{successMessage}</p>}

            <div className='form_btnss'>
              <button type="submit">Start Now</button>
            </div>
          </div>
        </form>
        <Outlet />
      </div>
    </div>
  )
}

export default Gurugram
