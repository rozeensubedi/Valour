import styled from "styled-components"
import InputImagePortrait from "../../../../src/common/assets/images/placeholder-portrait.webp"

const ServiceStyle = styled.section`
  .service-section-content {
    display: grid;
    gap: 3rem;
    grid-template-columns: repeat(3, 1fr);
  }
  .service-icons {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--site-bg-color);
    padding: 1rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1),
      0 1px 2px -1px rgba(0, 0, 0, 0.1);
    width: 4.8rem;
    height: 4.8rem;
    color: var(--site-primary-color);
    margin-bottom: 4rem;
    border-radius: 100%;
    transition: all 0.3s;
  }
  .service-content-items {
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    padding: 3rem 2rem;
    background: linear-gradient(145deg, #dfdfdf, #fafafa);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    border-radius: 2rem;
    transition: all 0.3s;
  }
  .service-content-items h3 {
    display: flex;
    gap: 3rem;
    align-items: center;
    justify-content: space-between;
    font-weight: 600;
  }
  .service-info h3{
    font-size: 2.5rem;
  } 
  .service-content-image img {
    width: 100%;
    height: 44rem;
    object-fit: cover;
    border-radius: 2rem;
  }
  .service-detail-info {
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    min-height: 44rem;
    height: 100%;
    background-color: #000;
    border-radius: 2rem;
    background-image: url(${InputImagePortrait});
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    padding: 3rem;
    position: relative;
    overflow: hidden;
    z-index: 1;
  }
  .service-detail-info:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: transparent;
    background-color: var(--site-secondary-bg-color);
    opacity: 0.4;
    transition: background 0.3s, border-radius 0.3s, opacity 0.3s;
    z-index: -1;
  }
  .service-detail-info .site-title {
    color: var(--site-alt-text-color);
  }
  .service-detail-info span {
    color: var(--site-primary-color);
    text-transform: uppercase;
    font-size: var(--site-font-size-small);
  }
  .service-detail-icon {
    text-align: end;
    display: block;
  }
  .service-content-items:hover {
    background: linear-gradient(
      145deg,
      var(--site-primary-color),
      var(--site-secondary-color)
    );
  }
  .service-content-items:hover .site-title {
    color: var(--site-alt-text-color);
  }
  @media only screen and (max-width: 1100px) {
    .service-section-content {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  @media only screen and (max-width: 567px) {
    .service-section-content {
      grid-template-columns: repeat(1, 1fr);
    }
  }
`

export default ServiceStyle
