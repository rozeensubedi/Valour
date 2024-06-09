import styled from "styled-components"

export const ContactUsStylingWrapper = styled.div`
  .header-text {
    position: relative;
    display: inline-block;
    margin-top: 0;
    text-transform: uppercase;
    letter-spacing: 0.3rem;
    font-size: var(--site-font-size-normal);
    margin-left: 1.5rem;
    font-weight: 600;
    line-height: 3rem;
    color: var(--site-primary-color);
  }
  .contact-section-header {
    display: flex;
    align-items: center;
    position: relative;
    margin-bottom: 1rem;
  }
  .contact-us-header-circle {
    animation: zoom-style 0.7s infinite linear alternate;
  }
  input[type="text"],
  textarea {
    border-radius: 0;
    border-width: 0 0 0.2rem 0;
    padding: 15px 0;
    margin-bottom: 4.5rem;
    border-color: rgba(113, 113, 113, 0.7);
    font-size: var(--site-font-size-normal);
  }
  .site-contact-section .column.column-7 {
    padding-right: 5rem;
  }
  .site-contact-section .column.column-5 {
    padding-left: 5rem;
  }
  .site-contact-section .contact-right-content {
    padding: 6rem;
    border: 0.1rem solid var(--site-primary-color);
  }
  .contact-detail-info {
    margin-top: 5rem;
  }
  .contact-detail-info .contact-info-group,
  .contact-detail-info .contact-social-links {
    display: flex;
    gap: 4rem;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem
  }
  .contact-social-links p{
    margin: 0;
  }
  .contact-detail-info .social-links {
    display: flex;
    gap: 2rem;
    justify-content: flex-start;
    align-items: center;
  }
  .contact-detail-info .social-links > a {
    border: 0.1rem solid #000;
    padding: 0.5rem;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
  }
  .error-message-container {
    display: flex;
    padding: 20px;
    align-items: center;
    gap: 20px;
    background-color: #ffcccc;
    border: 1px solid #ff9999;
    color: #d01313;
    margin-bottom: 30px;
    }
    .error-message-container p{
        margin: 0 !important;
        color: #d01313;
    }
    

    @media (max-width: 991px) {
        .contact-us-infos{
            flex: 0 0 95% !important;
            max-width: 95.66%;
            margin: 0 15px  20px 15px;
            min-height: 750px;
            max-height: 1000px;
        }
    }
  }
  .error-message-container p {
    margin: 0 !important;
    color: #d01313;
  }
  @keyframes zoom-style {
    0% {
      -webkit-transform: scale(1.1);
      transform: scale(1.1);
    }

    100% {
      -webkit-transform: scale(1.5);
      transform: scale(1.5);
    }
  }
`
