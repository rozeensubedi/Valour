import styled from "styled-components";

const ServiceItemStyle = styled.li`
img {
    width: 5rem;
    height: 5rem;
    object-fit: cover;
  }
      .service-items-title {
    display: block;
    padding-top: 1rem;
    color: var(--site-alt-text-color);
    text-transform: uppercase;
    font-weight: 400;
  }
`;

export default ServiceItemStyle;