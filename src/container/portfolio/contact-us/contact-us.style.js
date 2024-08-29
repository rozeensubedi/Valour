import styled from "styled-components"

const ContactUsStyle = styled.section`
  input:not([type="submit"]),
  textarea {
    padding: 2rem !important;
    font-size: var(--site-font-size-normal) !important;
    border-radius: 0.5rem;
    outline: none;
    border: 1px solid #e4e4e4;
  }
    .info-group, .info-group > .placeholder, .contact-info{
        display: flex;
    align-items: center;
    font-size: var(--site-font-size-small);

    }
    input.button{
    color: #fff;
    }
 
  .info-group {
    gap: 3rem;
  }
    .info-group > .placeholder{
    gap: 0.5rem;
    }
    .contact-info{
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    height: 85%;
    }
`

export default ContactUsStyle
