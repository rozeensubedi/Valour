import styled from "styled-components"

const ContentImageStyle = styled.div`
  .faq-content-image {
    box-shadow: 0px 0px 50px rgba(0, 0, 0, 0.15);
    border-radius: 3rem;
    border: 0.8rem solid var(--site-alt-text-color);
    margin-left: 10rem;
    margin-right: 5rem;
  }

  .faq-content-image img {
    border-radius: 3rem;
    width: 100%;
    height: 52rem;
    object-fit: cover;
  }

  .experince-number {
    display: block;
    font-size: 6rem;
    font-weight: 900;
    line-height: 1.2;
  }

  .experince-title {
    display: block;
    font-size: 2rem;
    font-weight: 900;
    line-height: 1.2;
  }

  .experince-year {
    position: absolute;
    bottom: 15%;
    left: 4%;
    background-color: var(--site-bg-color);
    display: inline-block;
    padding: 3rem 2rem;
    box-shadow: 0px 0px 50px rgba(0, 0, 0, 0.15);
    border-radius: 1.5rem;
  }
  @media only screen and (max-width: 767px) {
    .faq-content-image {
      margin-left: 0;
    }
    .experince-year {
      display: none;
    }
  }
  @media only screen and (max-width: 1200px) {
    .faq-content-image {
      margin-right: 0;
    }
  }
`
export default ContentImageStyle
