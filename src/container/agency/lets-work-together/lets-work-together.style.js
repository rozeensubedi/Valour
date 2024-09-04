import styled from "styled-components"

const LetsWorkTogetherStyle = styled.section`
  .site-work-section {
    position: relative;
  }
  .lets-go-together-container {
    background: var(--site-secondary-bg-color);
    padding: 15rem 5rem;
    text-align: center;
    border-radius: 1.5rem;
    position: relative;
    z-index: 1;
  }
  .site-work-section:before {
    position: absolute;
    left: 0;
    top: 30rem;
    right: auto;
    bottom: auto;
    z-index: 2;
    max-width: 50rem;
    max-height: 50rem;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-image: linear-gradient(
      45deg,
      var(--site-color-accent-1),
      var(--site-color-accent-2)
    );
    opacity: 0.2;
    filter: blur(100px);
    content: "";
  }
  .site-work-section:after {
    position: absolute;
    z-index: 2;
    max-width: 50rem;
    max-height: 50rem;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    opacity: 0.2;
    filter: blur(100px);
    content: "";
    left: auto;
    top: -10rem;
    right: 0;
    bottom: auto;
    background-image: linear-gradient(
      45deg,
      var(--site-color-accent-3),
      var(--site-color-accent-4)
    );
  }
  .lets-go-together-container .content {
    max-width: 60rem;
    margin: auto;
    color: var(--site-alt-text-color);
  }
  .content p {
    color: var(--site-text-color);
    font-weight: 400;
    font-size: var(--site-font-size-small);
  }
  @media only screen and (max-width: 767px) {
    .lets-go-together-container{
      padding: 8rem 3rem;
    }
  }
`
export default LetsWorkTogetherStyle
