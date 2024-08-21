import styled from "styled-components"

const IgImageWrapperStyle = styled.div`
  .ig-image-wrapper {
    position: relative;
    opacity: 1;
    overflow: hidden;
    transition: all 0.5s ease;
  }
  .image-likes {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    position: absolute;
    top: -5rem;
    left: 2rem;
    color: var(--site-alt-text-color);
    transition: 0.3s top ease-in-out;
  }
  .ig-image-wrapper:hover .image-likes {
    top: 1.5rem;
  }
  .ig-image-wrapper img {
    width: 100%;
    height: 20rem;
    object-fit: cover;
  }
  .ig-image-wrapper a:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--site-text-color);
    opacity: 0.2;
  }
  .ig-logo {
    position: absolute;
    bottom: -5rem;
    right: 2rem;
    color: var(--site-alt-text-color);
    transition: 0.3s bottom ease-in-out;
  }
  .ig-image-wrapper:hover .ig-logo {
    bottom: 1rem;
  }
`

export default IgImageWrapperStyle
