import styled from "styled-components"

const ServiceItemStyle = styled.div`
  .service-section-detail {
    padding: 4rem;
    background-color: var(--site-bg-color);
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.08);
    min-height: 35rem;
    align-content: center;
  }
  .service-section-detail:hover {
    background: -webkit-gradient(
      linear,
      left top,
      right top,
      from(#ff6809),
      color-stop(50%, #ffc709),
      to(#ffe709)
    );
    background: -webkit-linear-gradient(left, #ff6809, #ffc709, #ffe709);
    background: -o-linear-gradient(left, #ff6809, #ffc709, #ffe709);
    background: linear-gradient(to right, #ff6809, #ffc709, #ffe709);
  }
  .service-section-detail:before {
    width: calc(50% + 10px);
    height: calc(50% + 10px);
    margin: 0px;
  }
  .icons-button svg {
    width: 3rem;
    height: 3rem;
  }
`
export default ServiceItemStyle
