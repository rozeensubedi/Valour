import styled from "styled-components"

const ShapeLeftStyle = styled.div`
  .shape-left-image {
    position: absolute;
    top: -30rem;
    left: 0;
    max-width: 50rem;
    height: 50rem;
  }
  .animation {
    animation-name: effect;
    animation-timing-function: linear;
    animation-duration: 7s;
    animation-delay: 0s;
    animation-iteration-count: infinite;
    animation-direction: alternate;
  }
  @keyframes effect {
    from {
      transform: scale(0.8);
      -webkit-transform: scale(0.8);
    }
    to {
      transform: scale(1);
      -webkit-transform: scale(1);
    }
  }
`

export default ShapeLeftStyle
