import styled from "styled-components"

const ContactUsStyle = styled.div`
  .site-section.site-contact-section {
    color: var(--site-alt-text-color);
    background-color: var(--site-primary-color);
    padding: 0;
  }
  .site-contact-section .wrapper-fluid {
    padding: 0;
  }
  .contact-right-content,
  .contact-right-content img {
    height: 100%;
    object-fit: cover;
  }
  .contact-left-content {
    max-width: 60rem;
    margin-left: auto;
    margin-right: 4rem;
  }
  .contact-left-content .site-title {
    color: var(--site-alt-text-color);
  }
  .contact-left-content .sub-title,
  .contact-left-content .sub-title:before {
    color: var(--site-alt-text-color);
  }
  .send-message {
    width: 100%;
    background-color: var(--site-bg-color);
    color: var(--site-text-color);
    border-radius: 0.5rem;
  }
  .form-group select {
    width: 100%;
  }
  .form-group select,
  .form-group input {
    border: none;
    font-size: 1.4rem;
    height: 5.3rem;
    width: 100%;
    background: #5a5bf0;
    color: var(--site-alt-text-color);
    box-shadow: 0 0 0 1px #8c8dff;
    padding: 10px 35px 10px 23px;
    border-radius: 0.5rem;
    margin-bottom: 3rem;
    text-indent: 0px !important;
    outline: none;
  }
  input[type="date"]::-webkit-calendar-picker-indicator {
    filter: invert(1);
  }
  .site-contact-section .column-6:first-child {
    align-self: center;
  }
  .form-items::placeholder {
    color: var(--site-alt-text-color);
  }
  @media only screen and (max-width: 1300px) {
    .contact-left-content {
      max-width: 100%;
      padding: 4rem;
      margin: 0;
    }
  }
`
export default ContactUsStyle
