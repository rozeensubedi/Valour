import styled from "styled-components"

const ContactUsStyle = styled.section`
  .site-section.site-contact-section{
    margin-bottom: 6rem;
  }
  .contact-content.contact-left-content{
    background-color: #f8f4f1;
  }
  .site-contact-section .wrapper {
    -webkit-box-shadow: 0px 11px 109px 0px rgba(0, 0, 0, 0.14);
    box-shadow: 0px 11px 109px 0px rgba(0, 0, 0, 0.14);
    border-radius: 2rem;
    backgroud: #fff;
    overflow: hidden;
  }
  .contact-content {
    padding: 3rem;
  }
  .site-contact-section  .column-row-collapse > .column-6:last-child {
    background: linear-gradient(
      90deg,
      rgba(0, 155, 19, 1) 0%,
      rgba(0, 255, 100, 1) 100%
    );
    color: var(--site-alt-text-color);
  }
  input[type="text"],
  input[type="number"],
  input[type="email"] {
    background: transparent;
    border: none !important;
    border-bottom: 0.2rem solid var(--site-bg-color) !important;
    outline: none;
    border-radius: 0;
    font-size: var(--site-font-size-normal);
    padding: 3rem 1rem 1rem 0 !important;
    margin: 0 !important;
  }
  ::placeholder {
    color: var(--site-alt-text-color);
    font-weight: 500;
  }
  .contact-submit {
    // background-color: var(--site-secondary-bg-color);
    display: inline-block;
    border: none;
    border-radius: 0.4rem;
    margin-top: 4rem;
    padding: 2rem 4rem;
  }
  .contact-left-content img {
    width: 100%;
    height: 14rem;
    object-fit: cover;
    border-radius: 2rem;
  }
  .contact-left-content .column-8 span {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    padding: 0.4rem 0;
    font-size: 1.8rem;
    font-weight: 500;
  }
  .contact-left-content .title-content {
    font-size: var(--site-font-size-medium) !important;
    font-weight: 600;
    font-family: var(--site-font-family-heading);
  }
  .contact-left-content .MuiAccordion-root {
    border: none;
    border-bottom: 0.1rem solid;
    background: transparent;
  }
  .contact-left-content .MuiAccordion-root:last-child {
    border: none;
  }
  .contact-left-content .MuiAccordionSummary-root {
    padding: 0 !important;
    background: transparent;
  }
  .contact-left-content .MuiAccordionSummary-content {
    margin-left: 0;
    margin-top: 2rem;
    margin-bottom: 2rem;
  }
  .contact-left-content .MuiAccordionDetails-root {
    padding: 0 0 3rem;
  }
  @media only screen and (min-width: 992px) {
    .contact-content {
      padding: 10rem 5rem;
    }
    input[type="text"],
    input[type="number"],
    input[type="email"] {
    padding-top: 5rem;
  }
`

export default ContactUsStyle
