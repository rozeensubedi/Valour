import React, {useState } from "react"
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
    <div className="column column-7 column-sm-12">
      <div className="contact-section-header">

        <FaCircle
          className="contact-us-header-circle"
          color="orange"
          size={10}
        />
        <span className="header-text">Get In touch</span>
      </div>
      <h2 className="site-title site-title-big mb-40">Reach Out To Us</h2>
      <form onSubmit={submitForm} className="form-section contact-form-section">
        <div className="column-row">
          <div className="column column-6 column-xs-12">
            <input type="text" placeholder="First Name" name="firstName" />
            {errors.firstName && <span>Please fill out this field</span>}
          </div>
          <div className="column column-6 column-xs-12">
            <input type="text" placeholder="Last Name" name="secondName" />
            {errors.lastName && <span>Please fill out this field</span>}
          </div>
          <div className="column column-6 column-xs-12">
            <input type="text" placeholder="Your Number" name="phoneNumber" />
            {errors.phoneNumber && <span>Please fill out this field</span>}
          </div>
          <div className="column column-6 column-xs-12">
            <input type="text" placeholder="Your Email" name="email" />
            {errors.email && <span>Please fill out this field</span>}
          </div>
          <div className="column column-12">
            <input type="text" placeholder="Company Name" name="companyName" />
            {errors.companyName && <span>Please fill out this field</span>}
          </div>
          <div className="column column-12">
            <textarea placeholder="Additional Message" name="message" />
            {errors.message && <span>Please fill out this field</span>}
          </div>
        </div>
        <div className="submit-button">
          <input className="button button-medium button-gradient button-rounded-small" type="submit" onClick={() => {}} value={"Submit"} />
        </div>
      </form>
      {(errors.firstName ||
        errors.lastName ||
        errors.phoneNumber ||
        errors.companyName ||
        errors.email ||
        errors.message) && (
        <div className="error-message-container">
          <MdOutlineError size={20} color="red" />
          <p>One or more fields have an error. Please check and try again.</p>
        </div>
      )}
    </div>
  )
}

export default ContactUsForm
