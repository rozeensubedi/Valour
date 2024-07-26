import styled from "styled-components"
import shapeImg from "../../../common/assets/images/hosting/banner/shapes.webp"

export const BannerStyle = styled.div`
  .site-section.site-banner-section {
    padding-top: 15rem;
    padding-bottom: 15rem;
    min-height: 80rem;
    background-image: url(${shapeImg});
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
    background-color: rgb(200 174 255 / 12%);
  }
  .site-banner-section .column-6:first-child {
    align-self: center;
    padding-right: 3rem;
  }
  .banner-button a {
    margin-right: 2rem;
    margin-bottom: 2rem;
    box-shadow: -4px 4px 0px 0px #ededfd;
  }
  .banner-button a:last-child {
    background-color: #ffffff;
    color: #0e2954;
    border-color: #e3e9ed;
  }
    .banner-button a:first-child:hover{
    color:#fff;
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
  @media only screen and (max-width: 991px) {
    .site-section.site-banner-section {
      padding: 10rem 0;
    }
  }
`