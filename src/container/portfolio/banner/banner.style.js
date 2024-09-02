import styled from "styled-components"

const BannerStyle = styled.section`
  .site-banner-section {
    padding: 10rem 0;
    position: relative;
  }
  .site-banner-section:before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 322px;
    height: 308px;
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
    margin-right: -5%;
    margin-top: -5%;
    z-index: -1;
  }

  .site-banner-section .banner-sub-title {
    color: var(--site-secondary-color);
    font-size: var(--site-font-size-medium);
    font-weight: 700;
    margin-bottom: 1rem;
  }
  .site-banner-section .site-title {
    background-image: linear-gradient(
      to right,
      var(--site-primary-color) 0%,
      var(--site-secondary-color) 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .banner-content-image {
    position: relative;
    max-width: 44rem;
    width: 100%;
    margin-left: auto;
    margin-right: auto;
  }
  .banner-content-image:before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 22rem;
    height: 22rem;
    border-radius: 50%;
    background: linear-gradient(
      260deg,
      var(--site-primary-color) 0%,
      rgba(115, 67, 210, 0) 100%
    );
    filter: blur(150px);
    margin-left: -5%;
    margin-bottom: -5%;
  }

  .banner-content-image img {
    width: 100%;
    height: 100%;
    border-radius: 3rem;
    transform: rotate(4.29deg);
    position: relative;
    border: 0.2rem solid transparent;
    transition: 0.3s;
    object-fit: cover;
  }
  .banner-content-image:hover img {
    transform: rotate(0deg);
    border: 0.2rem solid var(--site-primary-color);
  }
  .site-banner-section .button {
    display: flex;
    gap: 1rem;
    color: var(--site-primary-color);
    align-items: center;
    background-color: transparent;
  }
  .social-icons {
    color: var(--site-primary-color);
    width: 3.5rem;
    height: 3.5rem;
    border: 1px solid var(--site-primary-color);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    text-decoration: none;
    z-index: 1;
  }
  .banner-icons ul {
    display: flex;
    gap: 2.5rem;
    align-items: center;
  }
`

export default BannerStyle
