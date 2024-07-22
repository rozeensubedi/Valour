import styled from "styled-components";

const IgImageWrapperStyle = styled.div`
.ig-image-wrapper {
    position: relative;
  }
  .ig-image-wrapper:hover .image-likes {
    top: 5px;
  }
  .ig-image-wrapper:hover .ig-logo {
    bottom: 5px;
  }
  .image-likes {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: var(--site-font-size-normal);
    position: absolute;
    top: -50px;
    left: 10px;
    color: #fff;
    transition: 0.3s top ease-in-out;
  }
  .ig-logo {
    position: absolute;
    bottom: -50px;
    right: 10px;
    color: #fff;
    transition: 0.3s bottom ease-in-out;
  }`;

export default IgImageWrapperStyle;