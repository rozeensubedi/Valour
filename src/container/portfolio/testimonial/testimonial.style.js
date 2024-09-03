import styled from "styled-components"

const TestimonialStyle = styled.section`
  background-color: #ecf0f3;
  padding: 5rem 0;
  margin: 9rem 0;
  .testimonial-left-content {
    position: relative;
    height: 35rem;
    width: 35rem;
    margin-left: 0;
    margin-right: auto;
  }
  .testimonial-left-content:before {
    position: absolute;
    left: 0%;
    top: 0%;
    height: 100%;
    width: 100%;
    border: 2px dashed var(--site-primary-color);
    content: "";
    border-radius: 50%;
    animation: rotate 10s linear infinite;
  }
  .testimonial-content-image {
    text-align: center;
    height: 35rem;
    width: 35rem;
    min-width: 35rem;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 2rem;
    z-index: 1;
    position: relative;
  }
  .testimonial-content-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    background: linear-gradient(
      145deg,
      var(--site-primary-color),
      var(--site-secondary-color)
    );
    border-radius: 50%;
  }
  .testimonial-right-content .rating-stars {
    display: flex;
    gap: 1.5rem;
    align-items: center;
  }
  .testimonial-top-content {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    align-items: center;
    justify-content: space-between;
  }
  .testimonial-bottom-content {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    align-items: center;
    justify-content: space-between;
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 0.2rem solid #bcbcbc;
  }
  .testimonial-right-content p {
    font-size: var(--site-font-size-small);
    font-weight: 400;
    color: #666666;
  }
  .slider-number {
    font-size: var(--site-font-size-large);
    line-height: 1;
    color: transparent;
    -webkit-text-stroke: 1px #9e9393;
    font-weight: 900;
  }
  .testimonial-section-content {
    border: 0.6rem solid #fff;
    border-radius: 2rem;
    background: linear-gradient(90deg, #ffffff 20%, #ecf0f3 100%);
    padding: 10rem;
    position: relative;
    z-index: 1;
    overflow: hidden;
  }
  .testimonial-section-content:after {
    position: absolute;
    left: 0;
    top: 0;
    content: "";
    height: 100%;
    width: 300px;
    background-color: #ecf0f3;
    z-index: -1;
  }
  .testimonial-section-content .column {
    align-self: center;
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .testimonial-section-content {
      padding: 8rem 2rem;
    }
  }
  @media only screen and (max-width: 991px) {
    .testimonial-left-content {
      margin-left: auto;
    }
    .testimonial-section-content {
      padding: 5rem 3rem;
    }
  }
  @media only screen and (max-width: 500px) {
    .testimonial-left-content:before {
      display: none;
    }
    .testimonial-content-image,
    .testimonial-left-content {
      width: 100%;
      height: 100%;
      min-width: 100%;
    }
  }
  @keyframes rotate {
    from {
      -webkit-transform: rotate(0deg);
      transform: rotate(0deg);
    }
    to {
      -webkit-transform: rotate(360deg);
      transform: rotate(360deg);
    }
  }
`
export default TestimonialStyle
