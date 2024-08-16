import styled from "styled-components"

const DonateNowStyle = styled.section`
  .site-donate-section .column-6 {
    align-self: center;
  }
  .donate-content-left .donation-icon {
    align-items: center;
    background-color: var(--site-primary-color);
    border-radius: 50%;
    color: var(--site-alt-text-color);
    display: flex;
    height: 5rem;
    justify-content: center;
    width: 5rem;
  }
  .donation-contact-info {
    display: flex;
    gap: 2rem;
    align-items: center;
  }
  .donation-contact-info p {
    margin: 0;
    color: var(--site-secondary-color);
    font-weight: 500;
    font-size: 1.8rem;
  }
  .donate-content-left .donation-number {
    font-weight: 600;
    font-size: 2rem;
  }
  .donate-content-form {
    background: var(--site-bg-color);
    border-radius: 2rem;
    box-shadow: 0px 0px 15px 0px rgba(26, 26, 26, 0.1);
    text-align: center;
    overflow: hidden;
  }
  .donate-content-form .donate-form-header {
    padding-top: 3rem;
    padding-bottom: 2rem;
  }
  .donate-form-content {
    background-color: #ed4b4b;
    color: var(--site-alt-text-color);
    padding: 4rem 7rem 5rem;
  }
  .donate-form-content p {
    font-weight: 400;
    font-size: 1.8rem;
  }
  .form-group input {
    margin: 0;
    border-color: transparent;
    border-radius: 3rem;
    outline: none;
    padding: 1.5rem 2rem;
    font-size: var(--site-font-size-small);
  }
  .form-donation-amount {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin: 0 -1rem;
  }
  .form-donation-amount li {
    width: 33.333333%;
    padding: 0 1rem;
  }
  .form-donation-amount li a {
    color: var(--site-alt-text-color);
    padding: 1.2rem 0;
    border: 0.2rem solid #fff;
    border-radius: 2rem;
    display: inline-block;
    font-size: var(--site-font-size-small);
    font-weight: 600;
    min-width: 100%;
    min-height: 100%;
  }
  .form-donation-amount a:hover {
    background-color: var(--site-bg-color);
    color: var(--site-text-color);
  }
  .form-group .button {
    width: 60%;
  }
  @media only screen and (min-width: 1201px) {
    .donate-content-left {
      padding-right: 10rem;
    }
    .donate-form-content p {
    }
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .donate-content-left {
      padding-right: 5rem;
    }
  }
  @media only screen and (max-width: 1200px) {
    .donate-form-content {
      padding: 4rem;
    }
  }
`
export default DonateNowStyle
