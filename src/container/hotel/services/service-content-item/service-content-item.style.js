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
  }
  .service-content-details:hover .service-content-image:before {
    transform: translate(0, 0);
    width: calc(100% - 30px);
    height: calc(100% - 30px);
    margin: 5px;
    top: 1rem;
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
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
