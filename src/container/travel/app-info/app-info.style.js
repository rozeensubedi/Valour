import styled from "styled-components"

const AppInfoStyle = styled.section`
  .info-section {
    text-align: left;
    padding: 0 1rem;
  }
  .info-section p {
    font-size: var(--site-font-size-small);
    color: #363539;
    font-weight: 300;
  }
  .image-section-wrapper {
    padding: 0 2rem;
  }
  .image-section {
    position: relative;
    height: 100%;
    width: 90%;
    margin: auto;
  }
  .image-section > * {
    z-index: 5;
  }
  .image-ss {
    height: 100%;
  }
  .placeholder-image {
    position: absolute;
    right: -10%;
    bottom: -18%;
  }
  .image-section:before {
    left:0;
    bottom: 0;
    z-index: -1;
    content: "";
    width: 100%;
    height: 508px;
    position: absolute;
    -webkit-transition: all 1000ms ease;
    transition: all 1000ms ease;
    background: linear-gradient(
      90deg,
      rgb(67, 0, 231) 0%,
      rgb(125, 0, 252) 100%
    );
    border-radius: 200px 200px 20px 20px;
  }
  ul {
    margin: 0;
  }
  li {
    padding: 1rem 0;
    display: flex;
    align-items: center;
  }
  li > span {
    font-weight: 800;
    font-size: var(--site-font-size-small);
    line-height: 1.5;
  }
  li > .icon-wrapper {
    height: 2.5rem;
    width: 2.5rem;
    background-color: var(--site-primary-color);
    padding: 0.7rem;
    border-radius: 2rem;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    margin-right: 0.5rem;
  }
    .links-wrapper{
    display: flex;
    }
  .links-wrapper > a {
    background: #000;
    border: none;
    padding: 1rem;
    display: inline-block;
    margin: 1rem;
    width: 20rem;
  }
    a > .column-row{
    align-items: center;
    }
  .text-wrapper > * {
    text-align: left;
    color: #fff;
    display: block;
    margin-top: 0.3rem;
  }
  .store-icon {
    height: 5rem;
    width: 5rem;
    fill: #fff;
  }

  @media only screen and (max-width: 1200px) {
    .image-section-wrapper {
      margin-bottom: 8rem;
    }
  }
`
export default AppInfoStyle
