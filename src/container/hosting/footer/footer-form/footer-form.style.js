import styled from "styled-components";

const FooterFormStyle = styled.div`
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
`;
export default FooterFormStyle;