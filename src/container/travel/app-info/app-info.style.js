import styled from "styled-components"

const AppInfoStyle = styled.section`
  .app-features-list li {
    padding: 1rem 0;
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  .tick-icon {
    height: 2.5rem;
    width: 2.5rem;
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
  .app-links-list {
    display: flex;
    gap: 3rem;
    align-items: center;
  }
  .app-links-list a {
    background: #000;
    border: none;
    padding: 1.5rem;
    display: inline-block;
    width: 23rem;
  }
  .app-links-list span {
    text-align: left;
    color: var(--site-alt-text-color);
    display: block;
    margin-top: 0.5rem;
  }
  .app-links-list svg {
    height: 3.5rem;
    width: 3.5rem;
  }
  .app-links-list .column-4 {
    align-self: center;
  }

  .app-image-area {
    position: relative;
    margin-right: 7rem;
  }
  .app-image-one {
    width: 42rem;
    height: 60rem;
    margin: 0 auto;
    border: 0.8rem solid var(--site-seconadary-bg-color);
    border-bottom: none;
    border-top-left-radius: 50px;
    border-top-right-radius: 50px;
    overflow: hidden;
  }
  .app-image-two {
    width: 30rem;
    height: 30rem;
    border-radius: 2rem;
    overflow: hidden;
  }
  .app-image.app-image-two {
    position: absolute;
    bottom: -5rem;
    right: -6rem;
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
      180deg,
      rgba(162, 176, 91, 1) 10%,
      rgba(0, 155, 19, 1) 100%
    );
    border-radius: 20rem 20rem 2rem 2rem;
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .app-image-area: before {
      display: none;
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
  @media only screen and (min-width: 992px) {
    .site-app-section .wrapper > .column-row > .column-6:last-child {
      align-self: center;
      padding-left: 4rem;
    }
  }
`
export default AppInfoStyle
