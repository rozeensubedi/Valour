import styled from "styled-components"

const FooterStyleWrapper = styled.section`
  .site-footer-section {
    padding-top: 8rem;
    padding-bottom: 6rem;
    background-color: #0a1324;
    color: var(--site-alt-text-color);
  }
  .site-footer-section p {
    margin: 0 0 1.8rem 0;
    color: #969eb2;
    font-size: var(--site-font-size-normal);
  }
  .footer-section-content li {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding-bottom: 1.5rem;
    color: #969eb2;
    font-size: var(--site-font-size-normal);
  }
  .links-wrapper h3,
  .recent-posts h3 {
    color: var(--site-alt-text-color);
    font-weight: 500;
    text-transform: capitalize;
    margin: 2rem 0;
    padding: 0 0 2rem 0;
  }
  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
  }
  .links-wrapper li {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding-bottom: 1.2rem;
    color: #969eb2;
    font-size: var(--site-font-size-normal);
  }
  .post-wrapper {
    display: flex;
    gap: 2rem;
  }
  .post-wrapper .post-title-wrapper {
    color: var(--site-alt-text-color);
    font-weight: 500;
    font-size: var(--site-font-size-normal);
    line-height: 26px;
    margin: 0 0 8px 0;
    text-transform: capitalize;
  }
  h3::after {
    border-radius: 10px;
    height: 2px;
    width: 92px;
    background-color: transparent;
    background-image: linear-gradient(to right, #04ce78, transparent);
    content: "";
    position: absolute;
    top: 61px;
    left: 17px;
  }
  img {
    object-fit: cover;
    border-radius: 1rem;
    width: 8rem;
    height: 8rem;
  }
  .post-date {
    display: flex;
    gap: 1.5rem;
    align-items: center;
  }
  .footer-bottom-area {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--site-alt-text-color);
    padding-top: 3rem;
    padding-bottom: 1rem;
    border-top: 0.1rem solid rgba(255, 255, 255, 0.35);
  }
  .footer-bottom-area a {
    color: var(--site-alt-text-color);
  }
  .social-links-wrapper {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
  }
    .social-links-wrapper li{
        background: #333;
        padding: 15px;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
    }
        .social-links-wrapper li:hover{
        background-color: var(--site-primary-color);
        }
         .social-links-wrapper a{
           display: flex;
        justify-content: center;
        align-items: center;
         }
  .recent-posts {
    padding-bottom: 5rem;
  }
  @media only screen and (max-width: 767px) {
    .footer-bottom-area {
      align-items: start;
      flex-direction: column;
    }
  }
    .post-wrapper img{
    height: 85px;
    width: auto;
    }
    .post-wrapper a{
    color: var(--site-alt-text-color);
    }
`

export default FooterStyleWrapper
