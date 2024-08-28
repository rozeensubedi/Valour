import styled from "styled-components"

const ServiceStyle = styled.section`
  background: var(--site-bg-color);

  .service-item {
    background: linear-gradient(145deg, #b7c2c9, #ffffff);
    padding: 2rem 3rem;
    border-radius: 1.5rem;
    box-shadow: 5px 5px 15px #d1d9e6, -5px -5px 15px #ffffff;
    transition: all 0.5s ease-in-out;
  }
  .service-item:hover {
    background: linear-gradient(
      145deg,
      var(--site-primary-color),
      var(--site-secondary-color)
    );
  }
  .service-item:hover .service-item > .service-item-image > svg,
  .service-item:hover h4,
  .service-item:hover p {
    color: var(--site-bg-color) !important;
  }
  .service-item:hover.service-item .icon-wrapper {
    height: 3rem;
  }

  .service-item h4 {
    font-weight: 700 !important;
  }
  .service-item-content {
    font-size: var(--site-font-size-small);
    line-height: 3.5rem;
  }
  .icon-wrapper {
    height: 0rem;
    display: block;
    width: 5rem;
    overflow: hidden;
    transition: all 0.5s ease-in-out;
  }
`

export default ServiceStyle
