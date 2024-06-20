import styled from "styled-components"

const FooterStyleWrapper = styled.footer`
  padding-top: 5rem;
  .site-footer-section p {
    font-size: var(--site-font-size-normal);
    margin-bottom: 2rem;
    color: #6d7c90;
  }
  .site-footer-section .column-4:first-child {
    padding-right: 4rem;
  }
  .site-footer-section .column-4 .column-3 img {
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
    width: 10rem;
    height: 6rem;
    object-fit: contain;
    margin-top: 1rem;
  }
  .footer-list-items {
    margin: 0;
    padding: 0;
    list-style-type: none;
  }
  .footer-list-items li {
    margin-bottom: 0.5rem;
    padding-bottom: 0.5rem;
  }
  .footer-list-items a {
    color: #6d7c90;
  }
  .footer-list-items a:hover {
    color: var(--site-primary-color);
  }
  .form-email-wrapper input {
    width: 80%;
    height: 4.5rem;
    border: none;
    border-right: none;
    padding: 0.3rem 1rem;
    background: #eee;
    font-size: var(--site-font-size-normal);
    box-shadow: 2px 2px 20px 0px rgba(20, 20, 20, 0.05);
    outline: none;
  }
  .form-email-wrapper {
    display: flex;
  }
  .button-subscribe {
    width: 20%;
    height: 4.5rem;
    color: var(--site-alt-text-color);
    background: var(--site-primary-color);
    font-size: var(--site-font-size-normal);
    padding: 0.5rem 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .social-links {
    display: flex;
    justify-content: flex-start;
    gap: 2rem;
  }
  .social-links a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 3.5rem;
    height: 3.5rem;
    background: var(--site-primary-color);
    border-radius: 50%;
    margin-top: 0.5rem;
  }
  .social-links svg {
    fill: #fff;
  }
  .social-links a:hover {
    background: #fff;
    border: 0.1rem solid #6d7c90;
  }
  .social-links a:hover svg {
    fill: var(--site-primary-color);
  }
`

export default FooterStyleWrapper
