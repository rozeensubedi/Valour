import styled from "styled-components"

const AboutStyle = styled.section`
  .about-left-content {
    position: relative;
    margin-bottom: 7rem;
  }
  .about-image img {
    width: 100%;
    border-radius: 2rem;
    object-fit: cover;
  }
  .about-image-one img {
    height: 55rem;
  }
  .about-image-second img {
    height: 35rem;
  }
  .about-image.about-image-one {
    margin-right: 16rem;
    position: relative;
  }
  .about-image.about-image-second {
    position: absolute;
    bottom: -6rem;
    width: 40%;
    right: 2rem;
  }
  .shape-icon {
    display: none;
  }
  .about-features-content .column-9 {
    align-self: center;
  }
  .about-features-image {
    display: flex;
    width: 12rem;
    height: 12rem;
    align-items: center;
    justify-content: center;
    border-radius: 100%;
    background-color: var(--site-secondary-bg-color);
  }
  .about-features-image img {
    object-fit: cover;
  }
  @media only screen and (min-width: 1201px) {
    .site-about-section .column-6 {
      align-self: center;
      padding-left: 6rem;
    }
    .shape-icon img {
      width: 14rem;
      height: auto;
      object-fit: contain;
      padding: 2rem;
    }
    .shape-icon {
      display: inline-block;
      margin-left: 12rem;
    }
     
  }
  @media only screen and (max-width: 630px) {
    .about-image.about-image-one {
      margin-right: 8rem;
    }
    .about-image.about-image-second {
      width: 50%;
    }
    .about-image-one img {
      height: 35rem;
    }
    .about-image-second img {
      height: 25rem;
    }
  }

  @media only screen and (max-width: 1024px) {
        .section-header  {
          text-align: center;
        }
        .about-features-content,{
         text-align: center;
        }
        .about-features-content mb-40 image{
          text-align: center;
        }
}

`
export default AboutStyle
