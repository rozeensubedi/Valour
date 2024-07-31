import styled from "styled-components"

const ContactUsStyle = styled.section`
  text-align: left;
  color: #fff;
  background-color: #fff;
  .contact-us-wrapper {
    -webkit-box-shadow: 0px 11px 109px 0px rgba(0, 0, 0, 0.14);
    box-shadow: 0px 11px 109px 0px rgba(0, 0, 0, 0.14);
    border-radius: 15px;
    backgroud: #fff;
  }
  .faq-area-wrapper,
  .form-area-wrapper {
    padding: 7.5rem 5rem;
  }
  .form-area-wrapper {
    background: linear-gradient(
      90deg,
      rgba(0, 155, 19, 1) 0%,
      rgba(0, 255, 100, 1) 100%
    );
    .faq-area-wrapper {
      background-color: #fff;
    }
    h3 {
      font-weight: 900;
    }
    .input-wrapper {
      margin: 0.5rem !important;
      padding: 0.5rem !important;
    }
    input[type="text"],
    input[type="number"],
    input[type="email"] {
      background: transparent !important;
      border: none !important;
      border-bottom: 2px solid #fff !important;
      outline: none;
      border-radius: 0px !important;
      padding: 3rem 1rem 1.5rem !important;
      font-size: var(--site-font-size-small) !important;
      color: #fff !important;
      font-weight: 600;
    }
    ::placeholder {
      /* Edge 12-18 */
      color: #fff !important;
      font-size: var(--site-font-size-normal) !important;
      font-weight: 600;
    }
    .contact-submit {
      background-color: #000;
      display: block;
      border-radius: 5rem;
      margin: 5rem 0.5rem 0;
      padding: 2rem 5rem;
    }
    .contact-submit:hover {
      background-color: #fff;
      color: #000;
      font-size: var(--font-size-medium);
    }
    .contact-us-wrapper .MuiPaper-root .accordian-item {
      border: none;
      border-radius: 0px;
      margin-bottom: 30px;
      padding-bottom: 30px;
      border-bottom: 1px solid #182022;
    }
   .contact-us-wrapper .MuiPaper-root .accordian-title {
      font-size: 2rem;
      padding: 0;
      border: none;
      color: #182022;
      font-size: 22px;
      font-weight: 800;
      max-width: 85%;
      line-height: 1.738;
      display: inline-block;
    }
    .contact-us-wrapper .MuiPaper-root .accordian-content{
      font-size: 18px;
    line-height: 30px;
    line-height: 1.667;
    padding: 14px 0px 0px;

      }
    .accordian-content-wrapper img{
        height: 100%;
        border-radius: 15px;

    }
  }
`

export default ContactUsStyle
