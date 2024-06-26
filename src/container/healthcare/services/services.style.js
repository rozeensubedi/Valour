import styled from "styled-components"

const ServiceStyle = styled.div`
  .site-section.site-service-section{
     padding-top: 5rem;
  }
  .service-section-content {
    position: relative;
    padding: 3rem;
    overflow: hidden;
    border-radius: 2rem;
    box-shadow: 0px 0px 10.6px rgba(97, 97, 97, 0.15);
  }
  .service-content-image img {
    width: 100%;
    height: 22rem;
    object-fit: cover;
    border-radius: 2rem;
    margin-bottom: 2.5rem;
  }
  .service-content-detail span {
    background-color: var(--site-primary-color);
    border-radius: 0 2rem 2rem 0;
    color: var(--site-alt-text-color);
    margin-bottom: 2rem;
    font-size: 1.6rem;
    display: inline-block;
    padding: 0.2rem 3rem 0.2rem 0;
    position: relative;
  }
  .service-content-detail span:before {
    content: "";
    position: absolute;
    bottom: 0;
    right: 100%;
    height: 100%;
    width: 3rem;
    background-color: inherit;
  }
  .service-content-detail p {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .service-shape-box {
    position: absolute;
    bottom: 0;
    right: 0;
  }
`

export default ServiceStyle
