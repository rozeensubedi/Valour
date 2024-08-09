import styled from "styled-components"

const NewsletterStyle = styled.section`
  .newsletter-wrapper {
    background-color: var(--site-primary-color);
    max-height: 30rem;
    overflow: hidden;
  }
  .newsletter-content-wrapper {
    padding: 2rem 4rem;
  }
  .content-wrapper {
    width: 80%;
  }
    .content-wrapper p{
    letter-spacing: 0;
    line-height: 1.7;
    color: #b2b3ff;
    }
  form {
    display: flex;
    align-items: stretch;
    background: var(--site-seconadary-bg-color) !important;
  }
  .button {
    background: var(--site-seconadary-bg-color);
    border: none !important;
    color: #fff;
    border-radius: 0px !important;
  }
  .button:hover {
    border: none !important;
    color: #fff;
    border-radius: 0px !important;
  }
  input[type="email"] {
    padding: 1rem !important;
    margin: 0 !important;
    border: none !important;
  }
  
`

export default NewsletterStyle
