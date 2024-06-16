import styled from "styled-components"

export const ContactUsStyleWrapper = styled.div`
  text-align: center;
  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
  }
  .contact-form-wrapper {
    padding-top: 50px;
    align-items: stretch;
  }
  .contact-form-wrapper img {
    height: 100%;
    object-fit: cover;
  }
    .contact-info-content-wrapper li{
      font-size: 18px;
      padding: 0 25px;
      font-weight: 500;
      color: #3e445b;
    }

  .contact-info-wrapper,
  .contact-info-content-wrapper ul {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  .contact-info-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  .form-wrapper {
  }
  h6 {
    font-size: 16px;
    line-height: 16px;
    text-transform: uppercase;
    padding-left: 15px;
    font-weight: 400;
    margin-bottom: 15px;
    color: #333;
  }
  h6::before,
  h6::before {
    content: "/";
    font-size: 18px;
    line-height: 18px;
    font-weight: 900;
    color: var(--site-primary-color);
  }
  .form-group {
    padding-bottom: 20px;
    text-align: left;
    transition: all 0.5s ease-in-out 0s;
  }
  .form-group input,
  .form-group textarea {
    padding: 10px 0;
    width: 100%;
    height: 60px;
    color: #333;
    border-radius: 0;
    font-size: 16px;
    font-weight: 400;
    background: transparent;
    margin-bottom: 30px;
    border-width: 00 1px 0;
    border: none;
    outline: none;
    border-bottom: 2px solid #eee;
  }
  .form-group p {
    color: red;
  }
  .form-group input:focus,
  .form-group textarea:focus {
    border-width: 0 0 2px 0;
    border-bottom-color: var(--site-primary-color);
  }
  .form-group textarea {
    height: 100px;
  }

  form input[type="submit"] {
    border-bottom: none !important;
    background-color: var(--site-primary-color);
    color: #fff;
    padding: 15px 30px;
    border: 1px solid var(--site-primary-color);
    border-radius: 10px;

    height: 100%;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.5s ease-in-out 0s;
    display: block;
  }
  form input[type="submit"]:hover {
    background-color: #fff;
    color: #333;
  }
    .icon-wrapper{
    background-color: var(--site-primary-color);
   padding: 13px 20px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 25px;
    display: inline-block;
    }
    
  
`
