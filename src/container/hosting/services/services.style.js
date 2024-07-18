import styled from "styled-components"

const HostingServicesStyle = styled.section`
  .site-section {
    background-color: rgb(241, 245, 249);
    padding-top: 10rem;
    padding-bottom: 10rem;
  }
  .service-section-content {
    position: relative;
    border-radius: 0.5rem;
    padding: 3rem 2rem;
    background-color: var(--site-bg-color);
    box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
    transition: all 0.5s;
  }
  .service-section-content:hover {
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
  }
  .service-content-details {
    display: flex;
    gap: 3rem;
    justify-content: space-between;
    align-items: center;
  }
  .service-content-image img {
    width: 20rem;
    height: 8rem;
    object-fit: contain;
  }
  .column-4:last-child .service-content-image img {
    object-fit: cover;
    border-radius: 50%;
  }
  .service-content-info p {
    margin: 1.5rem 0;
  }
  .service-pricing span {
    color: var(--site-primary-color);
    font-size: var(--site-font-size-small);
    font-weight: 700;
  }
  .service-section-content:after {
    position: absolute;
    content: "";
    width: 0.4rem;
    height: 0;
    background-color: #1062fe;
    top: 0;
    right: 0;
    -webkit-transition: 0.5s;
    transition: 0.5s;
  }
  .service-section-content:hover:after {
    height: 100%;
  }
  .service-button {
    position: relative;
    display: flex;
    align-items: center;
    background-color: var(--site-primary-color);
    padding: 1rem 2rem;
    border-radius: 0.5rem;
    color: var(--site-alt-text-color);
    font-weight: 600;
    border-color: var(--site-primary-color);
    max-width: 14rem;
  }
  .service-button:hover.service-button svg {
    transform: translateX(250%);
    z-index: 1;
  }
  .service-button:hover.service-button span {
    transform: translateX(0px);
    z-index: 1;
  }
  .service-button span {
    transform: translateX(10px);
    transition: all 0.3s ease-in-out;
  }
  .service-button svg {
    position: absolute;
    transform: translateY(0%);
    z-index: -1;
    transition: all 0.3s ease-in-out;
  }
  @media only screen and (max-width: 500px) {
    .service-content-details {
      flex-direction: column;
      text-align: center;
    }
    .column-4:last-child .service-content-image img{
      width: 10rem;
      height: 10rem;
    } 
    .service-button {
      margin: 0 auto;
    }
  }
`

export default HostingServicesStyle
