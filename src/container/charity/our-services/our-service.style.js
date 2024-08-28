import styled from "styled-components"

const OurServiceStyle = styled.section`
  .site-section.site-service-section {
    background-color: var(--site-tertiary-bg-color);
    padding: 10rem 0 !important;
  }
  .site-service-section .column-6 .section-subtitle {
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .service-content-image img {
    width: 100%;
    height: 23rem;
    object-fit: cover;
    border-radius: 1rem;
  }
  .service-section-content {
    background-color: var(--site-bg-color);
    border-radius: 2rem;
    overflow: hidden;
    position: relative;
    padding: 1rem;
    z-index: 2;
  }
  .service-section-content .service-content-detail {
    text-align: center;
    padding: 3rem 2rem 5rem;
    min-height: 22rem;
  }
  .service-content-detail .button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.7rem 2rem;
    border-top-left-radius: 2rem;
    position: absolute;
    bottom: 0;
    right: 0;
  }
  .service-content-detail p {
    margin-bottom: 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .service-section-content:after {
    position: absolute;
    top: 0;
    bottom: -2px;
    left: 0;
    right: 0;
    content: "";
    opacity: 0;
    visibility: hidden;
    background-color: var(--site-secondary-color);
    border-radius: 20px;
    transition: all 500ms ease;
    transform: translate3d(0px, 100%, 0px);
    z-index: -1;
  }
  .service-section-content:hover:after {
    visibility: visible;
    opacity: 1;
    transform: translate3d(0px, 0%, 0px);
  }
  .service-section-content:hover,
  .service-section-content:hover .site-title {
    color: var(--site-alt-text-color);
  }
  @media only screen and (max-width: 1200px) {
    .service-section-content .service-content-detail {
      padding-left: 1rem;
      padding-right: 1rem;
    }
    .service-content-detail h3 {
      font-size: 2.4rem;
    }
  }
`

export default OurServiceStyle
