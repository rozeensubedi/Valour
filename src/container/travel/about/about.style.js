import styled from "styled-components"

const AboutStyle = styled.div`
  .features-image {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 13rem;
    height: 10rem;
    border-radius: 100%;
    background-color: var(--site-bg-color);
  }
  .features-list-detail {
    display: flex;
    gap: 2rem;
    align-items: center;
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
  .shape-icon img {
    width: 140px;
    height: auto;
    object-fit: contain;
    padding: 2rem;
  }
  .shape-icon {
    display: inline-block;
    margin-left: 12rem;
  }
  .site-about-section .column-6:last-child{
    align-self: center;
    padding-left: 7rem;
  }
`
export default AboutStyle
