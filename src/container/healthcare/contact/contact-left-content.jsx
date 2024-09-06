import React from "react"

function ContactLeftContent() {
  return (
    <div className="contact-left-content">
      <header className="section-header">
        <span className="sub-title">Book With Us Now</span>
        <h2 className="site-title site-title-big">Get an Appointment</h2>
        <div className="section-subtitle">
          Discomforts should not be rejected, therefore things of this kind.
        </div>
      </header>
      <form>
        <div className="column-row">
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="name"></label>

              <input
                type="text"
                id="name"
                name="name"
                className="from-items"
                placeholder="Your Name:"
              />
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="email"></label>

              <input
                type="text"
                id="email"
                name="email"
                className="from-items"
                placeholder="Email address:"
              />
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="department"></label>

              <select
                id="department"
                name="department"
                className="from-items"
                placeholder="Choose Your Department"
              >
                <option value="" disabled selected hidden>
                  Choose Your Department
                </option>

                <option value="Department 1">Department 1</option>
                <option value="Department 2">Department 2</option>
                <option value="Department 3">Department 3</option>
                {/* <option value="Department 4">Department 4</option> */}
              </select>
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="doctor"></label>

              <select
                id="doctor"
                name="doctor"
                className="from-items"
                placeholder="Choose Your Doctors"
              >
                <option value="" disabled selected hidden>
                  Choose Your Doctor
                </option>
                <option value="Doctor 1">Doctor 1</option>
                <option value="Doctor 2">Doctor 2</option>
                <option value="Doctor 3">Doctor 3</option>
                {/* <option value="Doctor 4">Doctor 4</option> */}
              </select>
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="date"></label>

              <input
                type="date"
                id="date"
                name="date"
                className="from-items"
                placeholder="mm/dd/yyyy"
              />
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="phone"></label>

              <input
                type="text"
                id="phone"
                name="phone"
                className="from-items"
                placeholder="Phone Number"
              />
            </div>
          </div>
          <div className="column column-12">
            <label htmlFor="send-message"></label>

            <input
              id="send-message"
              className="send-message"
              type="submit"
              value="Send Message"
            />
          </div>
        </div>
      </form>
    </div>
  )
}

export default ContactLeftContent
