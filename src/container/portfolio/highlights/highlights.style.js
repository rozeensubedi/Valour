import styled from "styled-components";

const HighlightStyle = styled.div`
  .site-linear-gradient {
    position: fixed;
    top: 0;
    right: 0;
    width: 35rem;
    height: 35rem;
    border-radius: 50%;
    background: var(--site-primary-color);
    background: -o-linear-gradient(
      190deg,
      var(--site-primary-color) 0%,
      rgba(115, 67, 210, 0) 100%
    );
    background: linear-gradient(
      260deg,
      var(--site-primary-color) 0%,
      rgba(115, 67, 210, 0) 100%
    );
    -webkit-filter: blur(150px);
    filter: blur(150px);
    z-index: -1;
  }
  .site-linear-gradient.left-side {
    bottom: 0;
    top: auto;
    left: 0;
    background: linear-gradient(
      30deg,
      var(--site-primary-color) 0%,
      rgba(115, 67, 210, 0) 100%
    );
  }
`
export default HighlightStyle