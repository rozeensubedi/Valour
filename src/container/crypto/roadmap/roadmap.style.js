import styled from "styled-components"

const RoadmapStyle = styled.section`
  .site-roadmap-section .wrapper-fluid {
    padding: 0;
  }
  .roadmap-top-items {
    position: relative;
    display: inline-block;
    z-index: 1;
  }
  .roadmap-line-content {
    width: 100%;
    height: 0.8rem;
    background: var(--site-primary-color);
    opacity: 0.5;
    margin-top: -5.8rem;
  }
  .roadmap-top-items:before {
    content: "";
    height: 16rem;
    width: 0.6rem;
    position: absolute;
    left: 4.5rem;
    top: 0rem;
    background-color: #388292;
  }
  .roadmap-top-content {
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding-left: 15rem;
    padding-right: 15rem;
  }
  .roadmap-title-details {
    padding-left: 3rem;
    padding-bottom: 2rem;
  }
  .roadmap-top-items p {
    padding-left: 7rem;
    padding-bottom: 5rem;
    margin: 0;
    max-width: 30rem;
  }
  .roadmap-top-items h3 {
    line-height: 4.2rem;
    padding-left: 7rem;
  }
  .roadmap-year-detail span {
    font-size: 1.4rem;
    font-weight: 600;
    color: var(--color-primary);
    padding-top: 1rem;
    display: block;
  }
  .roadmap-year-detail .roadmap-circle span {
    width: 1.6rem;
    height: 1.6rem;
    background: var(--site-primary-color);
    border-radius: 50%;
  }
  .roadmap-year-detail .roadmap-circle {
    height: 3.2rem;
    width: 3.2rem;
    border-radius: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 3.2rem;
    background: rgba(95, 251, 255, 0.5);
  }
  .roadmap-bottom-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-left: 9rem;
    padding-right: 6rem;
  }
  .roadmap-bottom-content .roadmap-top-items {
    display: flex;
    align-items: start;
    flex-direction: column;
    margin-top: -7.2rem;
  }
  .roadmap-bottom-content .roadmap-year-detail .roadmap-circle {
    margin-top: 1.2rem;
  }
  .roadmap-year-detail span {
    color: var(--site-primary-color);
    text-transform: uppercase;
    font-size: 1.8rem;
    font-weight: 600;
  }
  @media only screen and (max-width: 1300px) {
    .site-roadmap-section .wrapper-fluid {
      padding: 0;
    }
  }
  @media only screen and (min-width: 992px) {
    .roadmap-content-details {
      margin-top: 10rem;
    }
    .roadmap-bottom-content .roadmap-top-items h3 {
      padding-top: 6.8rem;
    }
    .roadmap-bottom-content .roadmap-top-items:before {
      top: 8rem;
    }
  }
  @media only screen and (max-width: 991px) {
    .roadmap-line-content,
    .roadmap-year-detail .roadmap-circle,
    .roadmap-year-detail span {
      display: none;
    }
    .roadmap-top-items p,
    .roadmap-top-items h3 {
      padding-left: 2rem;
    }
    .roadmap-bottom-content,
    .roadmap-top-content {
      padding: 0 5rem;
      flex-wrap: wrap;
      justify-content: space-between;
    }
    .roadmap-bottom-content .roadmap-top-items,
    .roadmap-top-content .roadmap-top-items {
      margin-top: 3rem;
    }
    .roadmap-top-items: before {
      left: 0;
      height: 100%;
    }
  }
  @media only screen and (max-width: 481px) {
    .roadmap-bottom-content,
    .roadmap-top-content {
      padding: 0 2rem;
    }
  }
`

export default RoadmapStyle
