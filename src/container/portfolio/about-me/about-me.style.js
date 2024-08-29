import styled from "styled-components"

const AboutMeStyle = styled.section`
  .about-me-content {
    font-size: var(--site-font-size-small);
    line-height: 3rem;
    color: #5a5a5a;
  }
  .number-wrapper {
    font-size: var(--site-font-size-big);
    font-weight: 700;
    display: block;
    background: #eaeaea;
    height: 10rem;
    width: 10rem;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
  }
  .text {
    font-size: var(--site-font-size-small);
    text-align: center;
  }
  .download-resume {
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.5s ease-in;
    color: #fff;
  }
    .download-resume:hover{
        background: transparent;
        color: #000;
    }
  .download-resume:hover.download-resume > svg {
    animation: moveUp 0.5s linear;
  }
  .about-me-image-section {
  min-height: 100%;
  min-width: 100%;
  position: relative;
  }
  .about-me-image{
     height: 50rem;
    min-width: 100%;
    object-fit: cover;
    object-position: top;
  }
  .about-me-image-absolute{
  position: absolute;
  bottom: 0;
  right: 8rem;
  }
  .about-me-image-absolute-text{
  font-size: var(--site-font-size-big);
  font-weight: 800;
  text-align: center;
  color: #fff;
  }
`
export default AboutMeStyle
