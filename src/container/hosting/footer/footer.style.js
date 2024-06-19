import styled from "styled-components"

const FooterStyleWrapper = styled.footer`
  padding-top: 80px;
  .footer-semi-title {
    font-size: 20px;
  }
  p {
    font-size: 14px;
    line-height: 1.8em;
    margin-bottom: 20px;
    color: #6d7c90;
    letter-spacing: -0.2px;
  }
  h5,
  .footer-semi-title,
  h2 {
    margin-bottom: 20px;
    font-weight: bold;
    color: #161c2d;
    font-size: 18px;
    text-transform: none;
  }
  .footer-list-items{
    margin: 0;
    padding: 0;
    list-style-type: none;
  }
  .footer-list-items li {
    margin: 3px 0;
  }
  .footer-list-items a {
    color: #5d6371;
    text-decoration: none !important;
  }
    .footer-list-items a:hover{
    color: var(--site-primary-color);
    }
  .form-email-wrapper {
    background-size: 100%;
    text-align: center;
  }
  .form-email-wrapper input {
    border: none;
    border-right: none;
    padding: 6px 12px;
    background: #eee;
    width: 80%;
    font-size: 21px;
    border-radius: 30px 0 0 30px;
    box-shadow: 2px 2px 20px 0px rgba(20, 20, 20, 0.05);
    height: 50px;
    outline: none;
  }
  .form-email-wrapper input:focus,
  .form-email-wrapper input:hover {
    background-color: #fff;
  }
  .form-email-wrapper {
    display: flex;
  }
  .button-subscribe {
    color: #5d6371;
    text-decoration: none;
    background: var(--site-primary-color);
    text-align: center;
    font-size: 21px;
    width: 20%;
    color: #fff;
    padding: 5px 0px;
    border-radius: 0 30px 30px 0;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .social-links {
    display: flex;
    justify-content: flex-start;
    gap: 20px;
  }
  .social-links a {
    background: var(--site-primary-color);
    height: 35px;
    width: 35px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
  }
  .social-links a > svg {
    fill: #fff;
  }
    .social-links a:hover{
    background: #fff;
    border: 1px solid #6d7c90;
    }
    .social-links a:hover svg{
    fill: var(--site-primary-color);
    }
`

export default FooterStyleWrapper
