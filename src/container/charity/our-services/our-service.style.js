import styled from "styled-components"

const OurServiceStyle = styled.section`
  background: #f1f1f1;
  .service-item {
    width: 30%;
  }
  .service-item-normal,
  .service-item-hover {
    border: 1px solid #e4e4e4;
    padding: 1rem;
    text-align: center;
    border-radius: 2.5rem;
  }
  .service-item-normal img,
  .service-item-hover img {
    border-radius: 1.5rem;
  }
  .service-item-content {
    padding: 9rem 2rem 2rem;
    border-bottom: 1px solid #e4e4e4;
  }
  .service-item-content p {
    font-size: var(--site-font-size-normal);
    font-weight: 400;
  }
  a.read-more {
    display: flex;
    padding: 1rem;
    justify-content: center;
    align-items: center;
    text-align: center;
    gap: 1rem;
    font-size: var(--site-font-size-small);
  }
  .service-item {
    position: relative;
  }
  .service-item-hover {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background: #686868;
    z-index: 10;
  }

  .service-item-hover {
    transition: transform 500ms ease, top 500ms ease;
    transform: translateY(0%) translateZ(150px) scaleY(0) rotateX(90deg);
  }

  .service-item:hover .service-item-hover {
    transform: translateY(0%) translateZ(0px) scaleY(1) rotateX(0deg);
  }
  .service-item-hover-container {
    position: relative;
    height: 100%;
    width: 100%;
  }
  .service-item-hover-container img {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
  .service-item-hover-content {
    z-index: 11;
    position: absolute;
    bottom: 0;
    color: #fff;
    background: rgba(0, 0, 0, 0.4);
    left: 0;
  }
  .service-item-hover-content > .read-more {
    border-top: 1px solid #e4e4e4;
  }
`

export default OurServiceStyle
