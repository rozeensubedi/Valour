import styled from "styled-components"
import shapeImg from "../../../common/assets/images/hosting/banner/shapes.webp"

export const BannerStyle = styled.section`
  display: flex;
  align-items: center;
  min-height: 80rem;
  background-image: url(${shapeImg});
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  background-color: rgb(200 174 255 / 12%);
  overflow: hidden;
  margin-bottom: 9rem;

  .column-6 {
    align-self: center;
  }

  .banner-button a {
    margin-right: 2rem;
    margin-bottom: 2rem;
    box-shadow: -4px 4px 0px 0px #ededfd;
  }

  .banner-button a:last-child {
    background-color: var(--site-bg-color);
    color: #0e2954;
    border-color: #e3e9ed;
  }

  .banner-button a:first-child:hover {
    color: var(--site-alt-text-color);
  }
  .banner-featured {
    display: flex;
    gap: 4rem;
    margin-top: 3rem;
  }
  .banner-featured span {
    font-size: var(--site-font-size-small);
    font-weight: 800;
  }
  .banner-featured h3 {
    font-weight: 400;
  }
  @media only screen and (min-width: 1601px) {
    .banner-image {
      width: 90rem;
    }
  }
  @media only screen and (min-width: 1401px) and (max-width: 1600px) {
    .banner-image {
      width: 80rem;
    }
  }
  @media only screen and (max-width: 1400px) {
    .banner-image {
      width: 70rem;
      margin: 0 auto;
    }
  }
  @media only screen and (max-width: 991px) {
    .banner-image {
      width: 100%;
    }
  }
`
