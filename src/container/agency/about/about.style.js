import styled from "styled-components"

export const AboutStyle = styled.div`
  .column span {
    margin-bottom: 2rem;
    display: block;
  }
  .about-image-one {
    margin-left: 14rem;
    margin-bottom: 5rem;
  }
  .about-image img {
    width: 100%;
    border-radius: 1rem;
    overflow: hidden;
    object-fit: cover;
  }
  .about-image-one img {
    height: 60rem;
  }
  .about-image-two img {
    height: 39rem;
  }
  .about-section-image,
  .about-image-one {
    position: relative;
  }
  .about-image-one:before {
    content: "";
    position: absolute;
    border: 0.7rem solid #94a6cf;
    top: -2rem;
    left: -2rem;
    width: 100%;
    height: 100%;
    border-radius: 1rem;
  }
  .about-image-two {
    position: absolute;
    bottom: -5.5rem;
    left: 0;
    width: 53%;
    z-index: 10;
  }
  @media only screen and (min-width: 992px) {
    .column.column-6:first-child {
      padding-right: 6rem;
      align-self: center;
    }
    .column.column-6:last-child {
      padding-left: 6rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .about-image-one img {
      height: 50rem;
    }
    .about-image-two img {
      height: 30rem;
    }
    .about-image-one {
      margin-left: 8rem;
    }
  }
`
