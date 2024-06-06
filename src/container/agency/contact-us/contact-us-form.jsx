import React, { useState } from "react"
import { IoRemoveOutline } from "react-icons/io5"
import { FaCircle } from "react-icons/fa"
import { MdOutlineError } from "react-icons/md"

function ContactUsForm() {
  const [errors, setErrors] = useState({
    firstName: false,
    lastName: false,
    phoneNumber: false,
    email: false,
    companyName: false,
    message: false
  });
  const validateForm = (formData) => {
    const { firstName, lastName, phoneNumber, email, companyName, message } = formData;
    return firstName && lastName && phoneNumber && email && companyName && message;
  };

  const submitForm = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = Object.fromEntries(formData);
    console.log(payload);

    if (validateForm(payload)) {
      // Add logic to submit form data
    } else {
      // Highlight fields with errors
      setErrors({
        firstName: !payload.firstName,
        lastName: !payload.lastName,
        phoneNumber: !payload.phoneNumber,
        email: !payload.email,
        companyName: !payload.companyName,
        message: !payload.message
      });
    }
  };

  return (
    <div className="contact-us-form column column-7 column-md-12 column-sm-12">
      <div className="contact-us-section-header">
        <IoRemoveOutline size={60} />
        <FaCircle
          className="contact-us-header-circle"
          color="orange"
          size={15}
        />

        <span className="header-text">Get In touch</span>
      </div>
      <h1>Reach Out To Us</h1>
      <form onSubmit={submitForm} className="form-section">
        <div className="column-row">
          <div className="column column-6 column-md-6 column-sm-6 form-group">
            <input type="text" placeholder="First Name" name="firstName" />
            {errors.firstName && <span>Please fill out this field</span>}
          </div>
          <div className="column column-6 column-md-6 column-sm-6 form-group">
            <input type="text" placeholder="Last Name" name="secondName" />
            {errors.lastName && <span>Please fill out this field</span>}
          </div>
        </div>
        <div className="column-row">
          <div className="column column-6 column-md-6 column-sm-6 form-group">
            <input type="text" placeholder="Your Number" name="phoneNumber" />
            {errors.phoneNumber && <span>Please fill out this field</span>}
          </div>
          <div className="column column-6 column-md-6 column-sm-6 form-group">
            <input type="text" placeholder="Your Email" name="email" />
            {errors.email && <span>Please fill out this field</span>}
          </div>
        </div>
        <div className="column-row">
          <div className="column column-12 column-md-12 column-sm-12 form-group">
            <input type="text" placeholder="Company Name" name="companyName" />
            {errors.companyName && <span>Please fill out this field</span>}
          </div>
        </div>
        <div className="column-row">
          <div className="column column-12 column-md-12 column-sm-12 form-group">
            <textarea placeholder="Additional Message" name="message" />
            {errors.message && <span>Please fill out this field</span>}
          </div>
        </div>
        <div className="form-group submit-btn">
          <input
            type="submit"
            onClick={() => {
            }}
            value={"submit"}
          />
        </div>
      </form>
      {(errors.firstName || errors.lastName || errors.phoneNumber || errors.companyName || errors.email || errors.message) && (
        <div className="error-message-container">
          <MdOutlineError size={20} color="red" />
          <p>One or more fields have an error. Please check and try again.</p>
        </div>
      )}
    </div>
  )
}

export default ContactUsForm
