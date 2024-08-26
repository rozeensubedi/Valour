import styled from "styled-components"

const ServiceStyle = styled.section`
background: var(--site-bg-color);

  .service-item {
    background: linear-gradient(145deg, #b7c2c9, #ffffff);
    padding: 2rem 3rem;
    border-radius: 1.5rem;
    box-shadow: 5px 5px 15px #d1d9e6, -5px -5px 15px #ffffff;
    transition: background 0.7s ease-in-out;
  }
  .service-item:hover {
    background: linear-gradient(
      145deg,
      var(--site-primary-color),
      var(--site-secondary-color)
    );
  }

  .service-item h4 {
    font-weight: 700 !important;
  }
  .service-item-content {
    font-size: var(--site-font-size-small);
    line-height: 3.5rem;
  }
  .icon-wrapper {
    height: 3rem;
    width: 5rem;
    overflow: hidden;
  }
`

export default ServiceStyle
