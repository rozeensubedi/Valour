import styled from "styled-components"

const AppInfoStyle = styled.section`
  position: relative;
  z-index: 5;
  .site-app-section .section-header {
    margin-bottom: 2rem;
  }
  .app-image-one {
    border: 0.8rem solid var(--site-tertiary-bg-color);
    border-bottom: none;
    border-top-left-radius: 5rem;
    border-top-right-radius: 5rem;
    height: 60rem;
    margin: 0 auto;
    overflow: hidden;
    max-width: 42rem;
  }
  .app-image-two {
    border-radius: 2rem;
    height: 30rem;
    margin-top: 2rem;
    overflow: hidden;
  }
  .app-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .app-image-area:before {
    left: 50%;
    bottom: 0;
    transform: translate(-50%);
    z-index: -1;
    content: "";
    width: 100%;
    height: 50rem;
    position: absolute;
    -webkit-transition: all 1000ms ease;
    transition: all 1000ms ease;
    background: linear-gradient(
      359deg,
      rgba(0, 185, 139, 0.9) 12%,
      rgba(220, 179, 20, 0.9) 100%,
      rgba(220, 179, 20, 1) 100%,
      rgba(0, 212, 255, 1) 100%
    );
    border-radius: 20rem 20rem 2rem 2rem;
  }
  .app-features-list li {
    align-items: center;
    display: flex;
    gap: 1rem;
    padding: 1rem 0;
  }
  .tick-icon {
    height: 2.3rem;
    width: 2.3rem;
    background-color: var(--site-primary-color);
    padding: 0.7rem;
    border-radius: 2rem;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .app-features-list span {
    font-weight: 800;
    font-size: 2.2rem;
  }
  .app-button-list,
  .app-button-list a {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
    align-items: center;
  }
  .app-button-list .button:not(:hover) {
    background: var(--site-tertiary-bg-color);
    border-color: transparent;
  }
  .app-button-list span {
    text-align: left;
    color: var(--site-alt-text-color);
    display: block;
    margin-top: 0.5rem;
  }
  .app-button-list svg {
    height: 3.5rem;
    width: 3.5rem;
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .app-image-area: before {
      display: none;
    }
  }
  @media only screen and (min-width: 568px) {
    .app-features-list li {
      width: 50%;
    }
    .app-features-list ul {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
    }
    .app-image-area {
      margin-right: 7rem;
      position: relative;
    }
    .app-image-two {
      max-width: 30rem;
    }
    .app-image.app-image-two {
      position: absolute;
      bottom: -5rem;
      right: -6rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .app-image-area: before {
      display: none;
    }
  }
  @media only screen and (min-width: 768px) and (max-width: 991px) {
    .app-image-area: before {
      width: 85%;
    }
  }
  @media only screen and (min-width: 1201px) {
    .site-app-section .column-6:last-child {
      align-self: center;
      padding-left: 4rem;
    }
  }
`
export default AppInfoStyle
