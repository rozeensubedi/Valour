import styled from "styled-components"

const RoadmapStyle = styled.section`
  .site-roadmap-section .wrapper-fluid {
    padding: 0 10rem;
  }
  .roadmap-top-items {
    position: relative;
    display: inline-block;
    z-index: 1;
  }
  .roadmap-line-content {
    width: 100%;
    height: 0.8rem;
    background: #fff;
    opacity: 0.1;
    margin-top: -5.8rem;
  }
  .roadmap-top-items:before {
    content: "";
    height: 24rem;
    width: 0.1rem;
    position: absolute;
    left: 4.8rem;
    top: 1rem;
    background: var(--site-secondary-color);
  }
  .roadmap-top-content {
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding-left: 20rem;
    padding-right: 15rem;
  }
  .roadmap-title-details {
    padding-left: 3rem;
    padding-bottom: 2rem;
  }
  .roadmap-top-items ul {
    padding-left: 9.2rem;
    padding-bottom: 6.7rem;
    margin: 0;
  }
  .roadmap-bottom-content .roadmap-top-items ul {
    padding-bottom: 0;
  }
  .roadmap-top-items li {
    list-style: disc;
  }
  .roadmap-top-items h3 {
    font-size: 2.2rem;
    line-height: 4.2rem;
    padding-left: 7rem;
    padding-bottom: 1rem;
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
    background: var(--site-secondary-color);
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
    background: rgba(165, 93, 255, 0.3);
  }
  .roadmap-content-details {
    margin-top: 10rem;
  }
  .roadmap-bottom-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-left: 12rem;
    padding-right: 4rem;
  }
  .roadmap-bottom-content .roadmap-top-items {
    display: flex;
    align-items: start;
    flex-direction: column;
    margin-top: -7.2rem;
  }
  .roadmap-bottom-content .roadmap-top-items:before {
    top: 6.8rem;
  }
  .roadmap-bottom-content .roadmap-top-items h3 {
    padding-top: 6.8rem;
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
  @media only screen and (max-width: 991px) {
    .roadmap-bottom-content {
      padding-left: 3rem;
      padding-right: 3rem;
    }
    .roadmap-top-content {
      padding-left: 15rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .roadmap-line-content,
    .roadmap-year-detail .roadmap-circle,
    .roadmap-year-detail span {
      display: none;
    }
    .roadmap-top-content,
    .roadmap-bottom-content {
      padding: 0 4rem;
      justify-content: space-between;
    }
    .roadmap-bottom-content .roadmap-top-items {
      margin-top: 0;
    }
    .roadmap-top-items: before {
      left: 0;
    }
    .roadmap-top-items h3{
      padding-left: 2rem;
    }
    .roadmap-top-items ul {
      padding-left: 3.5rem;
    }
  }
`

export default RoadmapStyle
