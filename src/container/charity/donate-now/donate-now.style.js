import styled from "styled-components"

const DonateNowStyle = styled.section`
  background: #f1f1f1;
  .semi-title,
  .contact-info,
  .icon-wrapper {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .semi-title,
  .start-donation-content p,
  .contact-info p,
  .form-header h4 {
    font-weight: 500;
  }
  .semi-title,
  .contact-info p {
    color: #5366c2;
  }
.start-donation-content p, .contact-info p > span{
    color: #7e7e7e;
}
.form-content,.form-group > .button {
color: #fff;
}
  .semi-title {
    font-size: var(--site-font-size-small);
  }
  .start-donation-content {
    width: 70%;
  }
  .start-donation-content h3 {
    font-weight: 700;
    letter-spacing: -0.04em;
  }
  .start-donation-content p {
    margin: 0;
    line-height: 3.6rem;
  }
  .icon-wrapper {
    background: orange;
    border-radius: 50%;
    height: 5rem;
    width: 5rem;
    justify-content: center;
  }
  .contact-info p > a {
    color: #242323;
    text-decoration: underline;
  }

  .start-donation-form-relative {
    position: relative;
  }
  .start-donation-form {
    position: absolute;
    width: 100%;
    top: 7rem;
    left: 0;
    background: #fff;
    border-radius: 2rem;
    text-align: center;
  }
  .form-header {
    padding: 2rem 0;
  }
  .form-content {
    background: #ed4b4b;
    padding: 3.5rem 7rem;
    color: #fff;
    border-bottom-left-radius: 2rem;
    border-bottom-right-radius: 2rem;
  }
  .form-content > p {
    width: 75%;
    margin: 1rem auto 2rem;
    font-weight: 600;
    line-height: 3rem;
    font-size: var(--site-font-size-normal);
  }
  .form-group input {
    margin: 0 !important;
    border-radius: 3rem;
    padding: 1.5rem 2rem !important;
    font-size: var(--site-font-size-small) !important;
  }
  .predefined-amount {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: space-between;
    margin: 0;
  }
  .predefined-amount > * {
    width: 30%;
    border: 2px solid #fff !important;

    border-radius: 2rem;
  }

  .predefined-amount > li > a {
    color: #000 !important;
    padding: 1.2rem 0;
    display: inline-block;
    min-width: 100%;
    min-height: 100%;
  }
  .predefined-amount > *:hover {
    background: #fff;
    color: #000;
  }
  .form-group > .button {
    width: 60%;
  }
    @media only screen and (max-width: 991px)
    {
        .start-donation-form{
        position: relative;
        }
        
    }
`
export default DonateNowStyle
