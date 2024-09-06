import styled from "styled-components"

const ContactUsStyle = styled.section`
  .contact-section-content {
    position: relative;
    background-color: #0b1935;
    padding: 12rem 0;
    margin-bottom: 9rem;
    overflow: hidden;
    z-index: 1;
  }
  .contact-section-content:before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    width: 95%;
    height: 40rem;
    bottom: -30rem;
    filter: blur(104px);
    border-radius: -26rem;
    background: linear-gradient(180deg, #044ad6 0% -52%);
    margin-left: auto;
    margin-right: auto;
    z-index: -1;
  }
  .contact-info-item {
    padding: 2rem 3rem;
    border: 0.1rem solid rgba(255, 255, 255, 0.1);
    border-radius: 1.1rem;
    background: rgba(255, 255, 255, 0.06);
    width: 85%;
    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  }
  .contact-info-text {
    font-weight: 500;
  }
  .contact-info-item .column {
    align-self: center;
  }
  .contact-us-form input[type="text"],
  .contact-us-form input[type="email"],
  .contact-us-form textarea {
    background: rgba(255, 255, 255, 0.06);
    padding: 2.5rem !important;
    border: 0.1rem solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 1rem;
    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
    transition: all 0.5s ease-in-out;
    outline: none !important;
  }
  input[type="text"],
  input[type="email"],
  ::placeholder,
  textarea,
  textarea::placeholder {
    font-size: var(--site-font-size-normal) !important;
    font-weight: 500;
  }
  .contact-us-form input:focus,
  .contact-us-form textarea:focus {
    background: #fff;
    color: #000;
  }
  .contact-us-form input:focus::placeholder,
  .contact-us-form textarea:focus::placeholder {
    color: var(--site-text-color);
  }
  input[type="submit"]:hover {
    color: var(--site-text-color);
  }
  .subscribe-to-us {
    padding-top: 9rem;
  }
  .subscribe-to-us .wrapper {
    background-color: rgba(74, 84, 119, 0.15);
    border-radius: 2rem;
    padding: 8rem 5rem;
  }
  .subscribe-to-us h3 {
    margin-bottom: 0;
  }
  .subscribe-input-wrapper .column-row {
    background: #fff;
    padding: 0.5rem 1.5rem;
    border: 0.1rem solid #d3d7da !important;
    border-radius: 1rem;
  }
  .subscribe-to-us input[type="email"] {
    background: transparent;
    color: #000;
    height: 100%;
    padding: 1.8rem 0 !important;
    margin: 0 !important;
    border: none;
  }
  .subscribe-to-us input[type="email"]:focus {
    border: none;
  }
  .subscribe-input-wrapper input[type="submit"] {
    background: transparent;
    height: 100%;
    padding: 0 !important;
    margin: 0 !important;
    border: none !important;
  }
  .subscribe-input-wrapper .column-4 {
    background-color: var(--site-primary-color);
    border: 0.1rem solid #d3d7da !important;
    border-radius: 0.5rem;
    text-align: center;
    padding: 1.8rem 0;
  }
  .subscribe-to-us .column-6 {
    align-self: center;
  }
  @media only screen and (max-width: 991px) {
    .contact-info-item {
      width: 100%;
    }
    .subscribe-to-us .wrapper {
      padding: 5rem 3.5rem;
    }
    .site-title {
      text-align: center;
    }
    .contact-us-form form {
      text-align: center;
    }
  }
`

export default ContactUsStyle
