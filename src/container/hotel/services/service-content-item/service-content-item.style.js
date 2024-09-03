import styled from "styled-components"

const ServiceContentItemStyle = styled.div`
  .service-content-image:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: 0.1rem solid var(--site-primary-color);
    transform: translate(-10px, -10px);
    transition: all 0.3s;
    z-index: 20;
  }
  .service-content-image {
    position: relative;
  }
  .service-content-image img {
    width: 100%;
    height: 60rem;
    object-fit: cover;
  }
`

export default ServiceContentItemStyle
