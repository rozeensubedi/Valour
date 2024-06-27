import styled from "styled-components"

const ContactUsStyle = styled.div`
  .site-contact-section .column-6:first-child {
    color: var(--site-alt-text-color);
    background-color: var(--site-primary-color);
  }
  .contact-left-content {
    width: 60rem;
    margin-left: auto;
    margin-right: 4rem;
    margin-top: 15rem;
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
  .from-items::placeholder {
    color: var(--site-alt-text-color);
  }
`
export default ContactUsStyle
