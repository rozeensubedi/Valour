import styled from "styled-components"

const ContactUsStyle = styled.div`
  background: #0a0a11;
  .contact-us-section {
    position: relative;
  }
  .contact-info-item {
    padding: 2rem 3rem;
    border: 2px solid var(--site-alt-text-color);
    border-radius: 1.1rem;
    background: #0e121d;
    width: 60%;
    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  }
  .contact-info-item > .column-row {
    justify-content: space-between;
  }
  .contact-info-text {
    font-weight: 300;
  }
  .column {
    align-self: flex-start;
  }

  .contact-us-form input[type="text"],
  .contact-us-form input[type="email"],
  .contact-us-form textarea {
    background: #243560;
    padding: 2.5rem !important;
    border: 1px solid var(--site-alt-text-color) !important;
    border-radius: 1.1rem;
    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
    transition: all 0.5s ease-in-out;
    outline: none !important;
  }

  input[type="text"],
  input[type="email"],
  ::placeholder,
  textarea,
  textarea::placeholder {
    font-size: var(--site-font-size-small) !important;
    font-weight: 400;
  }
  .contact-us-form input:focus,
  .contact-us-form textarea:focus {
    background: #fff;
    color: #000;
    border: none !important;
  }
  .contact-us-form input:focus::placeholder,
  .contact-us-form textarea:focus::placeholder {
    color: #fff;
  }
  input[type="submit"] {
    border-radius: 1rem;
    color: #fff;
  }
  input[type="submit"]:hover {
    color: #fff;
  }
  .subscribe-to-us {
    background: var(--site-primary-color);
    color: #000;
    border-radius: 1.5rem;
    padding: 5rem 3.5rem;
    position: absolute;
    bottom: -8rem;

    width: 94%;
  }
  .subscribe-to-us h3 {
    font-weight: 600;
    color: #fff;
  }
  .subscribe-to-us .column {
    align-self: center;
  }
  .subscribe-input-wrapper {
    background: #fff;
    padding: 0.5rem;
    border: 1px solid #d3d7da !important;
    border-radius: 1.1rem;
  }
  .subscribe-to-us input[type="email"] {
    background: transparent;
    color: #000;
    height: 100%;
    padding: 0 1rem !important;
    margin: 0 !important;
    border: none !important;
  }
  .subscribe-to-us .column-4 {
    text-align: right;
  }
  @media only screen and (max-width: 1100px) {
    .subscribe-to-us {
      width: 90%;
      text-align: center !important;
    }
    .subscribe-input-wrapper input[type="email"] {
      padding: 1rem !important;
      margin-bottom: 1rem !important;
      border: 1px solid #e6dbdb !important;
      border-radius: 1.3rem;
    }
    .subscribe-input-wrapper input[type="submit"] {
      width: 100%;
    }
    .contact-info-item {
      width: 100%;
    }
      .contact-wrapper{
      margin-bottom: 8rem !important;
      }
  }
`

export default ContactUsStyle
